import type { Announcement } from "../../model/AnnouncementSchema.ts";
import { AnnouncementSchema } from "../../model/AnnouncementSchema.ts";
import { venues } from "../venues.ts";

export const announcement_2026_12_09_torneo_ibercaja: Announcement = AnnouncementSchema.parse({
  id: "S67-torneo-ibercaja",
  type: "announcement",
  season: "2026-27",
  date: "2025-12-09T00:00:00Z",

  title: "Torneo Ibercaja Selecciones Autonómicas Cadetes",
  announcementType: "tournament",

  category: "U16M",

  venue: venues["caja-magica"],

  description: [
    "Torneo amistoso para las selecciones autonómicas cadetes",
    "para preparar el Campeonato de España de Selecciones Autonómicas",
  ],

  schedule: [
    {
      label: "J1 - Madrid vs Andalucía",
      date: "2025-12-12T18:00:00Z",
      opponent: "Andalucía",
    },
    {
      label: "J2 - Madrid vs Andalucía",
      date: "2025-12-13T09:00:00Z",
      opponent: "Andalucía",
    },
  ],

  references: [
    {
      type: "social-media",
      label: "Anuncio del torneo en Twitter FBM",
      url: "https://x.com/FBMadrid/status/2130636237316977037",
    },
    {
      type: "article",
      label: "Primeros ensayos para las selecciones",
      url: "https://www.fbm.es/noticia-88-13660/primeros-ensayos-para-las-selecciones",
    },
    {
      type: "social-media",
      label: "Crónica de la Federación Andaluza de Baloncesto",
      url: "https://x.com/FAB_Andaluza/status/2132460365200207972",
    },
    {
      type: "photo",
      label: "Fotos del torneo",
      url: "https://www.flickr.com/photos/fbmadrid/55705014023/in/album-72177720337192976",
    },
  ],
});
