export type GameMode = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  duration: string;
  players: string;
  energy: string;
  tags: string[];
  highlights: string[];
  rules: string[];
  vibes: string[];
};

export const gameModes: GameMode[] = [
  {
    slug: "uno-like",
    title: "UNO-like",
    tagline: "Cartas rápidas e reações instantâneas",
    summary:
      "Partidas curtas com cores, números e cartas especiais. Tudo leve, divertido e ideal para grupos que querem jogar sem stress.",
    duration: "6-8 min",
    players: "2-8",
    energy: "Caótico leve",
    tags: ["Cartas", "Ritmo", "Emojis"],
    highlights: [
      "Mecânicas inspiradas em Uno (sem marca oficial).",
      "Animações fluidas e feedback visual a cada jogada.",
      "Modo casual, sem ranking e sem pressão." 
    ],
    rules: [
      "Combine cor ou número para baixar cartas.",
      "Use +2, +4, inverter e pular para gerar caos.",
      "Ganhou? Solta uma reação para provocar a galera." 
    ],
    vibes: ["Neon", "Rápido", "Provocações"]
  },
  {
    slug: "roleta-real",
    title: "Roleta Real",
    tagline: "Desafios personalizados com suspense",
    summary:
      "Cada rodada gira uma roleta pseudo-3D com física divertida. Todos adicionam desafios e o resultado aparece com som imersivo.",
    duration: "3-5 min",
    players: "3-12",
    energy: "Sorte + gritos",
    tags: ["Roleta", "Desafios", "Party"],
    highlights: [
      "Rotação com som e vibração ao parar.",
      "Desafios personalizados pela turma.",
      "Visual 3D falso com brilho neon." 
    ],
    rules: [
      "Cada jogador adiciona 1-2 desafios.",
      "A roleta gira e escolhe quem vai cumprir.",
      "Sem punições pesadas: o foco é riso." 
    ],
    vibes: ["Suspense", "Barulho", "Aleatório"]
  },
  {
    slug: "desafio-rapido",
    title: "Desafio Rápido",
    tagline: "Verdades, desafios e caos em 60 segundos",
    summary:
      "Cartas aleatórias com desafios físicos leves e perguntas constrangedoras. O timer acelera o ritmo e a galera vibra junto.",
    duration: "5-7 min",
    players: "2-10",
    energy: "Ritmo alto",
    tags: ["Timer", "Verdade ou desafio", "Categorias"],
    highlights: [
      "Categorias Leve, Caótico e Pesado (opcional).",
      "Timer sempre visível para manter a pressão divertida.",
      "Feedback com emojis e reações rápidas." 
    ],
    rules: [
      "Compre uma carta e responda na hora.",
      "Se travar, escolha alguém para salvar com um novo desafio.",
      "Pontuação é só simbólica: vale a história." 
    ],
    vibes: ["Rápido", "Engraçado", "Surpresas"]
  },
  {
    slug: "perguntas-respostas",
    title: "Perguntas & Respostas",
    tagline: "Votação instantânea e respostas absurdas",
    summary:
      "Perguntas criativas para responder em grupo: quem é mais provável, o que você prefere, ou situações completamente sem noção.",
    duration: "4-6 min",
    players: "3-12",
    energy: "Social",
    tags: ["Votação", "Ranking", "Perguntas"],
    highlights: [
      "Votação em tempo real com animações.",
      "Resultados rápidos e ranking momentâneo.",
      "Perguntas que geram histórias e memes." 
    ],
    rules: [
      "Leia a pergunta e vote no celular.",
      "O resultado aparece com destaque do vencedor.",
      "Quem ganha escolhe a próxima categoria." 
    ],
    vibes: ["Debate", "Risadas", "Surpresas"]
  },
  {
    slug: "jogo-da-noite",
    title: "Jogo da Noite",
    tagline: "Cidade Dorme com narração automática",
    summary:
      "Jogo social por turnos com papéis secretos. A tela escurece na noite e a votação decide o rumo do dia.",
    duration: "12-18 min",
    players: "5-12",
    energy: "Suspense",
    tags: ["Narrativa", "Papéis", "Votação"],
    highlights: [
      "Papéis clássicos (polícia, detetive, vítima, assassino).",
      "Modos clássico ou rápido para sessões curtas.",
      "Narração automática com transições de luz." 
    ],
    rules: [
      "Durante a noite, siga as instruções da narração.",
      "De dia, discuta e vote para eliminar suspeitos.",
      "O jogo termina quando o assassino é encontrado." 
    ],
    vibes: ["Tensão", "Storytelling", "Teatral"]
  },
  {
    slug: "caos-total",
    title: "Caos Total",
    tagline: "Mistura aleatória de mini-jogos",
    summary:
      "Uma sequência maluca de regras com mímica, desenho, memes e desafios surpresa. O modo ideal para noite longa.",
    duration: "10-15 min",
    players: "3-12",
    energy: "Máximo",
    tags: ["Mix", "Surpresa", "Party"],
    highlights: [
      "Mistura Who Am I, Mímica e Batalha de Memes.",
      "Regras trocam aleatoriamente a cada rodada.",
      "Sempre termina com um momento caótico." 
    ],
    rules: [
      "O sistema sorteia um mini-jogo surpresa.",
      "Cada rodada tem um twist inesperado.",
      "Quem ganhar escolhe o próximo caos." 
    ],
    vibes: ["Aleatório", "Energia alta", "Memes"]
  }
];

export const getGameBySlug = (slug: string) =>
  gameModes.find((mode) => mode.slug === slug);
