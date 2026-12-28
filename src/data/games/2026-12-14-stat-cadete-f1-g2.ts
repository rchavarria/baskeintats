import type { Stats } from "../../model/StatsSchema.ts";
import { StatsSchema } from "../../model/StatsSchema.ts";
import { game_2026_09_26_torrelodones } from "./2026-09-26-torrelodones.ts";
import { game_2026_09_29_estudiantes } from "./2026-09-29-estudiantes.ts";
import { game_2026_10_04_alcorcon } from "./2026-10-04-alcorcon.ts";
import { game_2026_10_18_laso } from "./2026-10-18-laso.ts";
import { game_2026_10_25_zentro } from "./2026-10-25-zentro.ts";
import { game_2026_11_08_estudiantes } from "./2026-11-08-estudiantes.ts";
import { game_2026_11_15_torrelodones } from "./2026-11-15-torrelodones.ts";
import { game_2026_11_22_alcorcon } from "./2026-11-22-alcorcon.ts";
import { game_2026_12_03_zentro } from "./2026-12-03-zentro.ts";

export const stat_2026_12_14_cadete_f1_g2: Stats = StatsSchema.parse({
  id: "S67-stat-cadete-f1-g2",
  type: "stats",
  season: "2026-27",
  date: "2026-12-14T00:00:00Z",

  title: "Liga Ahorramás - Oro - Estadísticas",
  category: "U16M",

  games: [
    game_2026_09_26_torrelodones,
    game_2026_09_29_estudiantes,
    game_2026_10_04_alcorcon,
    game_2026_10_18_laso,
    game_2026_10_25_zentro,
    game_2026_11_08_estudiantes,
    game_2026_11_15_torrelodones,
    game_2026_11_22_alcorcon,
    game_2026_12_03_zentro,
  ],

  description: [
    "Estadísticas de los 10 partidos de la Liga Ahorramás, Oro, Fase 1, Grupo 2",
    "😭 No pudo ser",
    "El inicio pintaba muy feo, pero hubo muchos partidos muy reñidos",
    "Se decidieron en los últimos minutos, donde ya estábamos muy cansados y nos faltó ese puntito de energía y ambición",
    "Era muy difícil mantener la plaza de Oro, y no ha podido ser",
  ],

  references: [
    {
      type: "video",
      label: "Playlist con los videos de la temporada",
      url: "https://www.youtube.com/playlist?list=PLdiBke6Win0c",
    },
    {
      type: "stats",
      label: "Calendario de resultados de la fase",
      url: "https://fbm.es/informes.aspx?delegacion=1&grupo=17503&informe=calendario",
    },
    {
      type: "document",
      label: "Clasificación después de la última jornada",
      url: "https://fbm.es/informes.aspx?delegacion=1&grupo=17503&informe=resultados-clasificacion-proxima&ultima_jornada=110849&proxima_jornada=-1",
    },
  ],
});
