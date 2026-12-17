import type { AdvancedGame } from "../../model/GameSchema.ts";
import { AdvancedGameSchema } from "../../model/GameSchema.ts";
import { teams } from "../teams.ts";
import { venues } from "../venues.ts";

export const game_2026_12_12_seleccion_andalucia: AdvancedGame = AdvancedGameSchema.parse({
  id: "S67-amistoso-fbm-andalucia-j01",
  type: "advanced-game",
  season: "2026-27",
  date: "2026-12-12T18:00:00Z",

  competition: {
    name: "Campeonato de España de Selecciones Autonómicas",
    category: "U16M",
    phase: "Amistosos preparativos",
    round: "J1",
  },

  venue: venues["caja-magica"],

  home: {
    club: teams["seleccion-andalucia"],
    category: "U16M",
    opponent: true,
    scores: [24, 16, 17, 4],
  },

  away: {
    club: teams["seleccion-madrid"],
    category: "U16M",
    scores: [18, 33, 22, 28],
  },

  playerStats: {
    time: 11 * 60 + 43,
    fieldGoals: {
      made: 0,
      attempted: 0,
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
    assists: 1,
    steals: 0,
    turnovers: 2,
    blocks: {
      made: 0,
      received: 1,
    },
    faults: {
      made: 1,
      received: 0,
    },
    plusMinus: -2,
    efficiency: -5,
  },

  videos: {
    official: "https://youtu.be/EY4eKE9pJqA",
    others: [
      {
        label: "En directo",
        url: "https://youtu.be/6eJG0xrAMxI",
      },
    ],
  },

  recap: {
    title: "El día en que se jodió todo 😢",
    lines: [
      "Hoy todavía no lo sabemos, pero se puede intuir",
      "Ha salido una mierda de partido",
      "Está flojo, y no se ha sobrepuesto, se ha hundido, y el seleccionador le ha puesto la cruz",
      "Estamos fuera",
    ],
  },

  references: [
    {
      type: "social-media",
      label: "Arranca el torneo",
      url: "https://x.com/FBMadrid/status/2131818054866677894",
    },
    {
      type: "photo",
      label: "Fotos del torneo",
      url: "https://www.flickr.com/photos/fbmadrid/55705014023/in/album-72177720337192976",
    },
  ],
});
