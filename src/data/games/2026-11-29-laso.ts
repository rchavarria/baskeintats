import type { AdvancedGame } from "../../model/GameSchema.ts";
import { AdvancedGameSchema } from "../../model/GameSchema.ts";
import { EmptyAdvancedPlayerStats } from "../../model/PlayerSchema.ts";
import { teams } from "../teams.ts";
import { venues } from "../venues.ts";

export const game_2026_11_29_laso: AdvancedGame = AdvancedGameSchema.parse({
  id: "S67-liga-oro-f1-g2-j9",
  type: "advanced-game",
  season: "2026-27",
  date: "2026-11-29T09:00:00Z",

  competition: {
    name: "Liga Ahorramás - Cadete - Oro",
    category: "U16M",
    phase: "Fase 1 - Grupo 2",
    round: "J9",
  },

  venue: venues.retamar,

  home: {
    club: teams.laso,
    category: "U16M",
    opponent: true,
    scores: [24, 18, 24, 21],
  },

  away: {
    club: teams.alcobendas,
    category: "U16M",
    scores: [16, 10, 19, 22],
  },

  playerStats: EmptyAdvancedPlayerStats,

  videos: {
    // TODO: a la espera de conseguir el video de Rprz
    official: "https://youtu.be/official",
    others: [
      {
        label: "Canal Pou",
        url: "https://youtu.be/pou",
      },
      {
        label: "Canal CBA/Zilberman",
        url: "https://youtu.be/cba",
      },
    ],
  },

  recap: {
    title: "Más o menos lo esperado",
    lines: [
      "No pudimos asistir por enfermedad, pero el resultado fue el esperado.",
      "Los compañeros nos han echado de menos, pero las bajas es lo que tienen.",
      "A recuperarse, y a ayudar al equipo en la próxima jornada.",
    ],
  },

  references: [
    {
      type: "photo",
      label: "Fotos del mes de noviembre",
      url: "https://www.flickr.com/photos/fbmadrid/albums/72177720336815217",
    },
    {
      type: "document",
      label: "Informe de la jornada",
      // Grupo 17503 = Liga Ahorramás - Cadete - Oro
      // F1 - G2 - J1 = Última jornada 110840
      // ...
      // F1 - G2 - J9 = 110848
      url: "https://fbm.es/informes.aspx?delegacion=1&grupo=17503&informe=resultados-clasificacion-proxima&ultima_jornada=110848&proxima_jornada=110849",
    },
    {
      type: "article",
      label: "Previa de la jornada",
      url: "https://www.fbm.es/noticia-104-13641/la-liga-ahorramas-aprieta-el-paso",
    },
    {
      type: "article",
      label: "Crónica de la jornada",
      url: "https://www.fbm.es/noticia-104-13650/caen-dos-invictos-en-la-liga-ahorramas",
    },
  ],
});
