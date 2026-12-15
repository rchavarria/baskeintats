import type { Announcement } from "../../model/AnnouncementSchema.ts";
import { AnnouncementSchema } from "../../model/AnnouncementSchema.ts";
import { venues } from "../venues.ts";

export const announcement_2026_12_04_iscar_xxix: Announcement = AnnouncementSchema.parse({
  id: "S67-iscar-xxix",
  type: "announcement",
  season: "2026-27",
  date: "2026-12-04T00:00:00Z",

  title: "Torneo Internacional Villa de Íscar XXIX",
  announcementType: "tournament",
  category: "U16M",

  venue: venues.iscar,

  description: [
    "Torneo internacional de selecciones nacionales cadetes",
    "Por España, van los convocados por la española U16M.",
    "No estamos convocados, pero sí que lo están varios amigos nuestros, y queremos estar atentos.",
  ],

  schedule: [
    {
      label: "España vs. Grecia",
      date: "2026-12-04T19:15:00Z",
    },
    {
      label: "España vs. Alemania",
      date: "2026-12-06T19:15:00Z",
    },
    {
      label: "Final vs. Italia",
      date: "2026-12-07T18:15:00Z",
    },
  ],

  references: [
    {
      type: "video",
      label: "Playlist del torneo",
      url: "https://www.youtube.com/playlist?list=PLQszZX0BpXK4",
    },
    {
      type: "video",
      label: "España vs. Grecia",
      url: "https://www.youtube.com/live/z0_VgWhYSHc?si=SsH2L3XRpN41MBmj",
    },
    {
      type: "video",
      label: "España vs. Alemania",
      url: "https://www.youtube.com/live/_hBV8zENKO4?si=PX3RgPCSEhTdAXIz",
    },
    {
      type: "video",
      label: "Final: España vs. Italia",
      url: "https://www.youtube.com/live/bk7tp2bVpQg?si=UmvaEd2mOBpHgIsa",
    },
    {
      type: "article",
      label: "Anuncio por la Federación de Baloncesto de Castilla y León",
      url: "https://www.fbcyl.es/noticias/2664/Del%203%20al%204%20de%20diciembre%20vuelve%20el%20XXIX%20Torneo%20Internacional%20de%20Baloncesto%20Villa%20de%20%C3%8Dscar",
    },
    {
      type: "article",
      label: "FEB: Presentado el Torneo Internacional de Íscar 2026",
      url: "https://www.feb.es/2026/12/1/baloncesto/presentado-torneo-internacional-iscar-2026/106651.aspx",
    },
    {
      type: "article",
      label: "FEB: Crónica: Campeones en Íscar con buenas sensaciones",
      url: "https://www.feb.es/2026/12/8/baloncesto/campeones-iscar-con-buenas-sensaciones/106695.aspx",
    },
  ],
});
