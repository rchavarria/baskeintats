import type { Announcement } from "../../model/AnnouncementSchema.ts";
import { AnnouncementSchema } from "../../model/AnnouncementSchema.ts";
import { venues } from "../venues.ts";

export const announcement_2026_12_04_fbm: Announcement = AnnouncementSchema.parse({
  id: "S67-convocatoria-fbm-3",
  type: "announcement",
  season: "2026-27",
  date: "2026-12-04T00:00:00Z",

  title: "Convocatoria #3 - Federación de Baloncesto de Madrid",
  announcementType: "call-up",
  category: "U16M",

  venue: venues["caja-magica"],

  description: [
    "Tercera convocatoria para preparar el Campeonato de España de Selecciones Autonómicas 2027",
    "El grupo sigue siendo grande, de 18 convocados, con nuevos cortes y nuevos reenganches.",
    "La convocatoria comenzará el jueves 10 de diciembre, y se prolongará todo el mes, con entrenamientos y partidos amistosos.",
    "Cada entrenamiento será una prueba final; cada amistoso, una nueva experiencia.",
    "Hay que darlo todo... como nunca.",
  ],

  schedule: [
    {
      label: "Torneo amistoso, Andalucía",
      date: "2026-12-12T18:00:00Z",
    },
    {
      label: "Torneo amistoso, Baleares y Valencia",
      date: "2026-12-19T18:00:00Z",
    },
    {
      label: "Torneo amistoso en Calpe, Alicante",
      date: "2026-12-27T18:15:00Z",
    },
  ],

  references: [
    {
      type: "article",
      label: "Nota de prensa de la convocatoria",
      url: "https://www.fbm.es/noticia-88-13657/concentraci%C3%B3n-de-las-preselecciones-cadetes-e-infantiles",
    },
    // {
    //   type: "social-media",
    //   label: "Crónica de la convocatoria",
    //   url: "https://x.com/FBMadrid/status/2117523877257445470",
    // },
    // {
    //   type: "photo",
    //   label: "Concentraciones puente de noviembre 2026",
    //   url: "https://www.flickr.com/photos/fbmadrid/55627024453/in/album-72177720336442456",
    // },
    {
      type: "social-media",
      label: "Confirmación sede y fechas del CESA 2027",
      url: "https://x.com/BaloncestoESP/status/2117620310887530710",
    },
  ],
});

/*

Nuevos convocados:

ANDRES ARENAS PLAZA  REAL CANOE N.C.

Se mantienen en la convocatoria:

AIRAM ALONSO ALCÁZAR 	REAL MADRID
ÁLVARO HERNÁNDEZ MARTÍNEZ 	BALONCESTO ALCOBENDAS
ÁNGEL SANTAMARÍA MARTÍIN 	DISTRITO OLÍMPICO
CARLOS AGUIRRE BLANCO 	GIGANTES YOUTH SPORTS ACADEMY C.D.B.
DANIEL GARCIA BATISTA 	BALONCESTO FUENLABRADA
EINAR CHAVARRÍA LÓPEZ 	BALONCESTO ALCOBENDAS
JORGE JIMÉNEZ LÓPEZ 	REAL MADRID
JUNXI ZHANG 	ESTUDIANTES
LUCAS JUÁREZ CANALES 	REAL MADRID
MARCOS BUCERO CASTREJANA 	REAL MADRID
NOEL FUZIK  	DISTRITO OLÍMPICO
PLATON SHURMEL 	GIGANTES YOUTH SPORTS ACADEMY C.D.B.
SANTIAGO SIGUERO GARCÍA 	ESTUDIANTES
SERGIO CARBAYO SANTAMARÍA 	REAL MADRID
VICTOR KARDO NOBLEJAS  	GIGANTES YOUTH SPORTS ACADEMY C.D.B.

Se reenganchan en la convocatoria:

DAVID ORTE MOTTA 	BALONCESTO FUENLABRADA
PELAYO CABA MARTÍNEZ 	ESTUDIANTES
SERGIO COTO MARTÍN 	DISTRITO OLÍMPICO

Caen de la convocatoria:

MARTÍN LÓPEZ CASTILLO 	ZENTRO C.B.
CHRIS MANUEL ECHEZURÍA DURÁN 	GIGANTES YOUTH SPORTS ACADEMY C.D.B.
YAROSLAV PATRUSHEV 	ZENTRO C.B.

Siguen sin volver a estar convocados

ALONSO RUPÉREZ NÚÑEZ-MORGADES 	GIGANTES YOUTH SPORTS ACADEMY C.D.B.
ÁLVARO VIDAL SANZ 	ESTUDIANTES
DIEGO DAPENA GARCÍA 	DISTRITO OLÍMPICO
GAEL GÓMEZ ALONSO 	REAL MADRID
GAEL PEÑA VILLARES 	ELITE INTERNATIONAL SCHOOL C.D.E
GUILLERMO ESPÍN PEREDA 	BALONCESTO FUENLABRADA
JON BOTAS DE CORTINA 	GIGANTES YOUTH SPORTS ACADEMY C.D.B.
JORGE SORIA PEÑA 	GIGANTES YOUTH SPORTS ACADEMY C.D.B.
JOSE LUIS BENÍTEZ CORDON 	ESTUDIANTES
JOSUA ZILBERMAN ZIBERMAN 	BALONCESTO ALCOBENDAS
PABLO GONGORA MORENO 	ELITE INTERNATIONAL SCHOOL C.D.E
PABLO MARTÍNEZ FERREIRO 	REAL MADRID
PABLO MONTAÑÉS 	REAL CANOE N.C.
SIMÓN VALENTÍN OJEDA HRVATSKO 	TORRELODONES
UNAI GALLEGO GARCIA 	ESTUDIANTES

*/
