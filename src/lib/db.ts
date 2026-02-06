import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export type Player = {
  id: string;
  name: string;
  createdAt: number;
  lastSeen: number;
};

export type Session = {
  id: string;
  playerId: string;
  createdAt: number;
  lastSeen: number;
};

export type Room = {
  id: string;
  code: string;
  hostId: string;
  gameSlug: string;
  started: boolean;
  startedAt?: number;
  players: { id: string; name: string }[];
  createdAt: number;
  lastActive: number;
};

type DbShape = {
  players: Player[];
  sessions: Session[];
  rooms: Room[];
};

const DB_PATH = path.join(process.cwd(), "data", "db.json");
const SESSION_TTL_MS = 1000 * 60 * 30;
let lastKnownDb: DbShape | null = null;
let writeQueue: Promise<void> = Promise.resolve();

const normalizeCode = (value: string) =>
  value.replace(/[^a-z0-9]/gi, "").toUpperCase();

const snapshotDb = (db: DbShape): DbShape =>
  typeof structuredClone === "function"
    ? structuredClone(db)
    : JSON.parse(JSON.stringify(db));

const ensureDataDir = async () => {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
};

const normalizeDb = (data: Partial<DbShape> | null | undefined): DbShape => ({
  players: data?.players ?? [],
  sessions: data?.sessions ?? [],
  rooms: (data?.rooms ?? []).map((room) => ({
    started: false,
    ...room
  }))
});

const readDb = async (): Promise<DbShape> => {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const data = JSON.parse(raw) as DbShape;
    const normalized = normalizeDb(data);
    lastKnownDb = snapshotDb(normalized);
    return snapshotDb(normalized);
  } catch {
    if (lastKnownDb) {
      return snapshotDb(lastKnownDb);
    }
    return { players: [], sessions: [], rooms: [] };
  }
};

const writeDb = async (
  db: DbShape,
  options?: { preserveRooms?: boolean }
) => {
  writeQueue = writeQueue.then(async () => {
    await ensureDataDir();
    let nextDb = db;
    if (options?.preserveRooms) {
      const latest = lastKnownDb ?? (await readDb());
      nextDb = { ...db, rooms: latest.rooms };
    }
    const tempPath = `${DB_PATH}.tmp`;
    await fs.writeFile(tempPath, JSON.stringify(nextDb, null, 2));
    await fs.rename(tempPath, DB_PATH);
    lastKnownDb = snapshotDb(nextDb);
  });
  return writeQueue;
};

const pruneSessions = (sessions: Session[]) => {
  const now = Date.now();
  return sessions.filter((session) => now - session.lastSeen < SESSION_TTL_MS);
};

const generateCode = (rooms: Room[]) => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  let guard = 0;
  do {
    code = Array.from({ length: 4 }, () => alphabet[randInt(alphabet.length)]).join("");
    guard += 1;
  } while (rooms.some((room) => room.code === code) && guard < 10);
  return code;
};

const randInt = (max: number) => Math.floor(Math.random() * max);

export const createPlayer = async (name: string) => {
  const db = await readDb();
  const now = Date.now();
  const player: Player = {
    id: crypto.randomUUID(),
    name: name.trim(),
    createdAt: now,
    lastSeen: now
  };
  db.players.push(player);
  await writeDb(db, { preserveRooms: true });
  return player;
};

export const createSession = async (playerId: string) => {
  const db = await readDb();
  const now = Date.now();
  const session: Session = {
    id: crypto.randomUUID(),
    playerId,
    createdAt: now,
    lastSeen: now
  };
  db.sessions = pruneSessions(db.sessions).filter(
    (item) => item.playerId !== playerId
  );
  db.sessions.push(session);
  await writeDb(db, { preserveRooms: true });
  return session;
};

export const getPlayerBySession = async (sessionId: string) => {
  const db = await readDb();
  const now = Date.now();
  db.sessions = pruneSessions(db.sessions);
  const session = db.sessions.find((item) => item.id === sessionId);
  if (!session) {
    await writeDb(db);
    return null;
  }
  session.lastSeen = now;
  const player = db.players.find((item) => item.id === session.playerId);
  if (player) {
    player.lastSeen = now;
  }
  await writeDb(db, { preserveRooms: true });
  return player ?? null;
};

export const getActiveSessionCount = async () => {
  const db = await readDb();
  db.sessions = pruneSessions(db.sessions);
  await writeDb(db);
  return db.sessions.length;
};

export const createRoom = async (host: Player, gameSlug: string) => {
  const db = await readDb();
  const now = Date.now();
  const code = generateCode(db.rooms);
  const room: Room = {
    id: crypto.randomUUID(),
    code,
    hostId: host.id,
    gameSlug,
    started: false,
    players: [{ id: host.id, name: host.name }],
    createdAt: now,
    lastActive: now
  };
  db.rooms.push(room);
  await writeDb(db);
  return room;
};

export const joinRoom = async (code: string, player: Player) => {
  const db = await readDb();
  const now = Date.now();
  const normalizedCode = normalizeCode(code);
  const room = db.rooms.find((item) => item.code === normalizedCode);
  if (!room) {
    return null;
  }
  room.lastActive = now;
  if (!room.players.find((p) => p.id === player.id)) {
    room.players.push({ id: player.id, name: player.name });
  }
  await writeDb(db);
  return room;
};

export const getRoomByCode = async (code: string) => {
  const db = await readDb();
  const normalizedCode = normalizeCode(code);
  return db.rooms.find((room) => room.code === normalizedCode) ?? null;
};

export const startRoom = async (code: string, playerId: string) => {
  const db = await readDb();
  const normalizedCode = normalizeCode(code);
  const room = db.rooms.find((item) => item.code === normalizedCode);
  if (!room) {
    return { error: "Sala não encontrada" } as const;
  }
  if (room.hostId !== playerId) {
    return { error: "Apenas o host pode iniciar." } as const;
  }
  room.started = true;
  room.startedAt = Date.now();
  room.lastActive = Date.now();
  await writeDb(db);
  return { room } as const;
};
