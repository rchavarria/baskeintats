import type { Stats } from "../../model/StatsSchema.ts";
import { StatsSchema } from "../../model/StatsSchema.ts";
import { game_2026_09_20_sba } from "./2026-09-20-sba.ts";
import { game_2026_09_27_torrejon } from "./2026-09-27-torrejon.ts";
import { game_2026_10_18_canoe } from "./2026-10-18-canoe.ts";
import { game_2026_10_25_real_madrid } from "./2026-10-25-real-madrid.ts";
import { game_2026_11_07_canoe } from "./2026-11-07-canoe.ts";
import { game_2026_11_08_sba } from "./2026-11-08-sba.ts";
import { game_2026_11_15_torrejon } from "./2026-11-15-torrejon.ts";
import { game_2026_11_22_san_jorge } from "./2026-11-22-san-jorge.ts";

export const stat_2026_12_14_junior_f1_g1: Stats = StatsSchema.parse({
  id: "S67-stat-junior-f1-g1",
  type: "stats",
  season: "2026-27",
  date: "2026-12-14T00:00:00Z",

  title: "Liga Ahorramás - Oro - Estadísticas",
  category: "U18M",

  games: [
    game_2026_09_20_sba,
    game_2026_09_27_torrejon,
    game_2026_10_18_canoe,
    game_2026_10_25_real_madrid,
    game_2026_11_07_canoe,
    game_2026_11_08_sba,
    game_2026_11_15_torrejon,
    game_2026_11_22_san_jorge,
  ],

  description: [
    "Estadísticas de los partidos jugados de la Liga Ahorramás, Junior, Oro, Fase 1, Grupo 1",
    "😭 Tampoco pudo ser en junior",
    "Los demás equipos son muy, muy potentes",
    "Y los que podíamos haber ganado, no siempre lo hemos conseguido",
  ],

  references: [
    {
      type: "video",
      label: "Playlist con los videos de la temporada",
      url: "https://www.youtube.com/playlist?list=PLW4ozstQEst8",
    },
    {
      type: "stats",
      label: "Calendario de resultados de la fase",
      url: "https://fbm.es/informes.aspx?delegacion=1&grupo=17494&informe=calendario",
    },
    {
      type: "document",
      label: "Clasificación después de la última jornada",
      url: "https://fbm.es/informes.aspx?delegacion=1&grupo=17494&informe=resultados-clasificacion-proxima&ultima_jornada=110849&proxima_jornada=-1",
    },
  ],
});
