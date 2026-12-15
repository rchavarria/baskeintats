import type { Announcement } from "../../model/AnnouncementSchema.ts";
import { AnnouncementSchema } from "../../model/AnnouncementSchema.ts";
import { venues } from "../venues.ts";

export const announcement_2026_11_27_cesa_calendar: Announcement = AnnouncementSchema.parse({
  id: "S67-cesa-calendar",
  type: "announcement",
  season: "2026-27",
  date: "2026-11-27T00:00:00Z",

  title: "Calendario para el Campeonato de España de Selecciones Autonómicas 2026-27",
  announcementType: "milestone",
  category: "U16M",

  venue: venues.cartagena,

  description: [
    "Anuncian el calendario para el Campeonato de España de Selecciones Autonómicas 2026-27",
    "Ya se conocen las jornadas, los rivales, horarios y lugar de juego",
  ],

  schedule: [
    {
      label: "Grupo A - J1 - Aragón vs. Madrid",
      date: "2027-01-03T08:30:00Z",
      //venue: venues.cartagena
    },
    {
      label: "Grupo A - J2 - Madrid vs. Navarra",
      date: "2027-01-03T17:00:00Z",
      //venue: venues.cartagena-palacio
    },
    {
      label: "Grupo A - J3 - Madrid vs. Castilla y León",
      date: "2027-01-04T12:30:00Z",
      //venue: venues.san-javier
    },
  ],

  references: [
    {
      type: "document",
      label: "Calendario del Campeonato de España de Selecciones Autonómicas 2026-27",
      url: "https://www.fbm.es/descargar?seccion=noticia&id=5366&delegacion=1",
    },
    {
      type: "article",
      label: "Artículo en la web de la FBM",
      url: "https://www.fbm.es/noticia-90-13647/calendario-del-campeonato-de-espa%C3%B1a-infantil-y-cadete",
    },
    {
      type: "social-media",
      label: "Anuncio en Twitter",
      url: "https://x.com/FBMadrid/status/2126334393539068396",
    },
    {
      type: "article",
      label: "De la Asociación de Entrenadores AEEB",
      url: "https://www.aeeb.es/el-campeonato-de-espana-infantil-y-cadete-el-regalo-de-reyes-del-baloncesto-de-formacion/",
    },
  ],
});
