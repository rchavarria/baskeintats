import type { AdvancedGame } from "../../model/GameSchema.ts";
import { AdvancedGameSchema } from "../../model/GameSchema.ts";
import { teams } from "../teams.ts";
import { venues } from "../venues.ts";

export const game_2026_12_03_zentro: AdvancedGame = AdvancedGameSchema.parse({
  id: "S67-liga-oro-f1-g2-j10",
  type: "advanced-game",
  season: "2026-27",
  date: "2026-12-03T19:00:00Z",

  competition: {
    name: "Liga Ahorramás - Cadete - Oro",
    category: "U16M",
    phase: "Fase 1 - Grupo 2",
    round: "J10",
  },

  venue: venues.ferrandiz,

  home: {
    club: teams.alcobendas,
    category: "U16M",
    scores: [9, 13, 8, 14],
  },

  away: {
    club: teams.zentro,
    category: "U16M",
    opponent: true,
    scores: [24, 22, 26, 25],
  },

  playerStats: {
    time: 16 * 60 + 13,
    fieldGoals: {
      made: 0,
      attempted: 6,
    },
    threePointers: {
      made: 0,
      attempted: 1,
    },
    freeThrows: {
      made: 0,
      attempted: 0,
    },
    rebounds: {
      offensive: 0,
      defensive: 1,
    },
    assists: 0,
    steals: 0,
    turnovers: 3,
    blocks: {
      made: 0,
      received: 1,
    },
    faults: {
      made: 0,
      received: 1,
    },
    plusMinus: -19,
    efficiency: -9,
  },

  videos: {
    official: "https://youtu.be/ZRRv3qAQXsc",
    others: [
      {
        label: "Canal CBA",
        url: "https://youtu.be/wm_a2OcNZLs",
      },
    ],
  },

  recap: {
    title: "¡Qué desastre! Por favor",
    lines: [
      "Ea, ya está, ya hemos pasado el mal trago",
      "Fuera como fuese, lo íbamos a pasar mal, pero el partido ha sido un desastre.",
      "Teníamos varias bajas, y otros que estaban a medias, recuperándose de una semana con neumonía.",
      "Pero es que perdíamos el balón a lo tonto, nos ha costado la vida anotar.",
      "Ojalá no volvamos a ver a este grupo de ...",
    ],
  },

  references: [
    {
      type: "photo",
      label: "Fotos del mes de diciembre",
      url: "https://www.flickr.com/photos/fbmadrid/albums/72177720337408738/",
    },
    {
      type: "document",
      label: "Informe de la jornada",
      // Grupo 17503 = Liga Ahorramás - Cadete - Oro
      // F1 - G2 - J1 = Última jornada 110840
      // ...
      // F1 - G2 - J10 = 110849
      url: "https://fbm.es/informes.aspx?delegacion=1&grupo=17503&informe=resultados-clasificacion-proxima&ultima_jornada=110849&proxima_jornada=110850",
    },
    {
      type: "article",
      label: "Previa de la jornada",
      url: "https://www.fbm.es/noticia-104-13661/la-primera-fase-de-la-liga-ahorramas-llega-a-su-fin",
    },
    {
      type: "article",
      label: "Crónica de la jornada",
      url: "https://www.fbm.es/noticia-104-13676/la-%C3%BAltima-jornada-del-a%C3%B1o-corona-a-los-mejores-de-la-primera-fase",
    },
  ],
});
