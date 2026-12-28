import type { Scouting } from "../../model/ScoutingSchema.ts";
import { ScoutingSchema } from "../../model/ScoutingSchema.ts";

export const scouting_2026_12_27_catalunya_madrid: Scouting = ScoutingSchema.parse({
  id: "S67-scouting-u16-catalunya-madrid",
  type: "scouting",
  season: "2026-27",
  date: "2026-12-27T18:15:00Z",

  title: "Torneo Vila de Calp: Catalunya 🆚 Madrid",
  category: "U16M",

  description: [
    "Primer partido del torneo, la selección de Madrid se enfrentaba a Cataluña.",
    "Deberíamos haber estado ahí, pero no pudo ser.",
    "Por ahora, ha sido el único partido que ha perdido Madrid.",
  ],

  // - 27-dic
  // 🎥 [Catalunya 🆚 Madrid](https://www.youtube.com/watch?v=BtOgtQMAU0A)
  // 🗑️ 87-**78**
  // 📊 [stats](https://www.fbcv.es/competiciones/partido?id=79431)
  video: "https://www.youtube.com/watch?v=BtOgtQMAU0A",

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
| #4 VICTOR KARDU       |   3 |  14 | 0/0 | 0/1  | 1/2 |  1 |  0 |  0 |   3 |   0 |    0 |  1 |  1 |  2 |  -1 |
| #5 LUCAS JUAREZ       |   2 |  16 | 0/0 | 1/2  | 0/2 |  1 |  0 |  3 |   1 |   1 |    0 |  0 |  3 |  3 |   4 |
| #6 SERGIO CARBAYU     |   4 |  16 | 0/2 | 2/5  | 0/1 |  2 |  3 |  0 |   6 |   0 |    0 |  2 |  2 |  4 |  -3 |
| #7 SERGIO COTO        |  13 |  16 | 0/0 | 5/6  | 1/1 |  1 |  1 |  3 |   6 |   1 |    0 |  0 |  0 |  0 |  10 |
| #8 JORDI JIMÉNEZ      |  13 |  20 | 0/0 | 5/5  | 1/2 |  4 |  0 |  3 |   1 |   1 |    0 |  0 |  6 |  6 |  17 |
| #9 DANIEL GARCIA      |   3 |   8 | 1/1 | 1/2  | 0/1 |  1 |  1 |  2 |   1 |   0 |    0 |  0 |  1 |  1 |   3 |
| #10 NOEL FUZIK        |   6 |  20 | 0/0 | 0/3  | 2/4 |  2 |  0 |  3 |   1 |   1 |    0 |  1 |  4 |  5 |   8 |
| #11 AIRAM ALONSO      |   0 |  13 | 0/0 | 0/0  | 0/2 |  2 |  0 |  1 |   2 |   2 |    0 |  0 |  2 |  2 |  -1 |
| #12 MARCO BUCERU      |  13 |  19 | 1/2 | 6/9  | 0/2 |  0 |  1 |  3 |   1 |   1 |    0 |  5 |  3 |  8 |  21 |
| #13 ANGEL SANTAMARIA  |   4 |  21 | 0/0 | 2/3  | 0/0 |  1 |  1 |  1 |   4 |   0 |    0 |  0 |  0 |  0 |   0 |
| #14 SANTIAGO SIGUERO  |   5 |  19 | 1/2 | 2/4  | 0/0 |  1 |  2 |  5 |   0 |   1 |    0 |  1 |  2 |  3 |  12 |
| #15 PLAIGN SHURMEL    |  12 |  18 | 0/1 | 6/10 | 0/0 |  0 |  2 |  0 |   1 |   0 |    2 |  1 |  2 |  3 |  12 |
   */
  references: [
    {
      type: "web",
      label: "Estadísticas del partido",
      url: "https://www.fbcv.es/competiciones/partido?id=79431",
    },
    {
      type: "web",
      label: "Página oficial del torneo",
      url: "https://www.fbcv.es/torneo-ssaa-calpe",
    },
    {
      type: "photo",
      label: "Imágenes del partido",
      url: "https://www.flickr.com/photos/fbcv/55730915324/in/album-72177720337560690",
    },
    {
      type: "article",
      label: "Crónica del torneo",
      url: "https://www.fbcv.es/noticias/torneo-cadete-de-selecciones-autonomicas-vila-de-calp-2/",
    },
    {
      type: "web",
      label: "Partido Cataluña 85 🆚 74 Valencia",
      url: "https://www.fbcv.es/competiciones/partido?id=79433",
    },
  ],
});
