import type { AdvancedGame } from "../../model/GameSchema.ts";
import { AdvancedGameSchema } from "../../model/GameSchema.ts";
import { teams } from "../teams.ts";
import { venues } from "../venues.ts";

export const game_2026_12_13_seleccion_andalucia: AdvancedGame = AdvancedGameSchema.parse({
  id: "S67-amistoso-fbm-andalucia-j02",
  type: "advanced-game",
  season: "2026-27",
  date: "2026-12-13T09:00:00Z",

  competition: {
    name: "Campeonato de España de Selecciones Autonómicas",
    category: "U16M",
    phase: "Amistosos preparativos",
    round: "J2",
  },

  venue: venues["caja-magica"],

  home: {
    club: teams["seleccion-madrid"],
    category: "U16M",
    scores: [11, 19, 16, 25],
  },

  away: {
    club: teams["seleccion-andalucia"],
    category: "U16M",
    opponent: true,
    scores: [12, 14, 27, 13],
  },

  playerStats: {
    time: 7 * 60 + 54,
    fieldGoals: {
      made: 0,
      attempted: 1,
    },
    threePointers: {
      made: 0,
      attempted: 2,
    },
    freeThrows: {
      made: 0,
      attempted: 0,
    },
    rebounds: {
      offensive: 0,
      defensive: 0,
    },
    assists: 0,
    steals: 0,
    turnovers: 1,
    blocks: {
      made: 0,
      received: 0,
    },
    faults: {
      made: 1,
      received: 0,
    },
    plusMinus: 7,
    efficiency: -5,
  },

  videos: {
    official: "https://youtu.be/DkzkgEAHjuo",
    others: [
      {
        label: "En directo",
        url: "https://youtube.com/live/Kaq8yHHyKDg",
      },
    ],
  },

  recap: {
    title: "Ya no hay nada que hacer",
    lines: [
      "Ayer fue la prueba de fuego",
      "El partido de hoy no cuenta para nada para los seleccionados, el jefe ya tiene la decisión tomada",
      "Hoy un poquito mejor que ayer, pero nada destacable",
      "El seleccionador tampoco le ha dado mucho tiempo hoy, así que se masca la tragedia",
    ],
  },

  references: [
    {
      type: "social-media",
      label: "Anuncio del resumen",
      url: "https://x.com/FBMadrid/status/2132075745732354460?s=09",
    },
    {
      type: "social-media",
      label: "Resultados",
      url: "https://x.com/FBMadrid/status/2131862251996893218",
    },
    {
      type: "article",
      label: "Crónica",
      url: "https://fbm.es/noticia-123-13664/un-examen-de-m%C3%A1xima-exigencia",
    },
  ],
});
