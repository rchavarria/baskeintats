import type { Scouting } from "../../model/ScoutingSchema.ts";
import { ScoutingSchema } from "../../model/ScoutingSchema.ts";

export const scouting_2026_12_28_madrid_aragon: Scouting = ScoutingSchema.parse({
  id: "S67-scouting-u16-madrid-aragon",
  type: "scouting",
  season: "2026-27",
  date: "2026-12-28T08:30:00Z",

  title: "Torneo Vila de Calp: Madrid 🆚 Aragón",
  category: "U16M",

  description: ["Partido por el 3º puesto, debería ser fácil para Madrid"],

  // - 28-dic
  // 🎥 [Madrid 🆚 Aragón](https://www.youtube.com/watch?v=FMvbVKCHSuA)
  // 🗑️ **103**-52
  // 📊 [stats](https://www.fbcv.es/competiciones/partido?id=79434)
  video: "https://www.youtube.com/watch?v=FMvbVKCHSuA",

  clips: [
    {
      start: "6:25",
      description: "Arranca el partido",
      type: "good-play",
    },
  ],

  /*
| Jugador/a             | Pts | Min | TL  | T2   | T3  | Fp | Fr | As | Per | Rec | Mate | Ro | Rd | Rt | Val |
|-----------------------|----:|----:|-----|------|-----|---:|---:|---:|----:|----:|-----:|---:|---:|---:|----:|
| #4 Víctor Kardo       |   6 |  17 | 0/0 | 0/2  | 2/3 |  3 |  1 |  3 |   3 |   3 |    0 |  2 |  1 |  3 |   7 |
| #5 Lucas Juarez       |  11 |  19 | 0/0 | 4/4  | 1/3 |  3 |  1 |  5 |   3 |   2 |    0 |  0 |  3 |  3 |  14 |
| #6 Sergio Carbayo     |  11 |  16 | 1/1 | 5/5  | 0/1 |  3 |  1 |  2 |   5 |   0 |    0 |  1 |  4 |  5 |  10 |
| #7 Sergio Coto        |   3 |  18 | 3/6 | 0/1  | 0/2 |  3 |  3 |  4 |   4 |   6 |    0 |  0 |  1 |  1 |   5 |
| #8 Jorge Jimenez      |   2 |  17 | 0/2 | 1/1  | 0/1 |  2 |  0 |  4 |   2 |   3 |    0 |  0 |  2 |  2 |   4 |
| #9 Daniel Garcia      |   0 |  11 | 0/0 | 0/0  | 0/1 |  1 |  0 |  2 |   1 |   1 |    0 |  0 |  2 |  2 |   2 |
| #10 Noel Fuzik        |  10 |  18 | 0/2 | 2/3  | 2/4 |  3 |  1 |  4 |   0 |   3 |    0 |  0 |  4 |  4 |  14 |
| #11 Airam Alonso      |  14 |  17 | 2/3 | 6/9  | 0/1 |  0 |  2 |  2 |   2 |   2 |    0 |  0 |  1 |  1 |  14 |
| #12 Marco Bucero      |  20 |  19 | 4/7 | 8/10 | 0/0 |  1 |  5 |  2 |   1 |   4 |    3 |  1 |  3 |  4 |  30 |
| #13 Ángel Santamaría  |   6 |  14 | 0/0 | 3/5  | 0/1 |  1 |  0 |  3 |   2 |   2 |    0 |  0 |  1 |  1 |   6 |
| #14 Santiago Siguero  |   0 |  15 | 0/0 | 0/1  | 0/0 |  0 |  2 |  1 |   2 |   1 |    0 |  4 |  0 |  4 |   5 |
| #15 Platón Shurmel    |  20 |  19 | 2/4 | 9/13 | 0/0 |  1 |  4 |  0 |   3 |   0 |    2 |  2 |  6 |  8 |  22 |
   */
  references: [
    {
      type: "web",
      label: "Estadísticas del partido",
      url: "https://www.fbcv.es/competiciones/partido?id=79434",
    },
    {
      type: "web",
      label: "Página oficial del torneo",
      url: "https://www.fbcv.es/torneo-ssaa-calpe",
    },
    {
      type: "photo",
      label: "Imágenes del partido",
      url: "https://www.flickr.com/photos/fbcv/55730606182/in/album-72177720337560690",
    },
    {
      type: "article",
      label: "Crónica del torneo",
      url: "https://www.fbcv.es/noticias/torneo-cadete-de-selecciones-autonomicas-vila-de-calp-2/",
    },
  ],
});
