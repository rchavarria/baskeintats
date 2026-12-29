import type { Announcement } from "../../model/AnnouncementSchema.ts";
import { AnnouncementSchema } from "../../model/AnnouncementSchema.ts";
import { venues } from "../venues.ts";

export const announcement_2026_12_16_fbm: Announcement = AnnouncementSchema.parse({
  id: "S67-convocatoria-fbm-4",
  type: "announcement",
  season: "2026-27",
  date: "2026-12-16T00:00:00Z",

  title: "Convocatoria #4 - Federación de Baloncesto de Madrid",
  announcementType: "call-up",
  category: "U16M",

  venue: venues["caja-magica"],

  description: [
    "Última convocatoria para preparar el Campeonato de España de Selecciones Autonómicas 2027",
    "Al menos para nosotros 😢",
    "Después de un Torneo de Ibercaja desastroso, el seleccionador decidió no seguir con nosotros",
    "Pero aún así aparecemos como invitados",
  ],

  schedule: [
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
      type: "photo",
      label: "Imágenes del media day, con la equipación oficial de la selección",
      url: "https://www.flickr.com/photos/fbmadrid/55722791511/in/album-72177720337560293/",
    },
    {
      type: "article",
      label: "Nota de prensa de la convocatoria",
      url: "https://www.fbm.es/noticia-88-13683/selecciones-cadetes-e-infantiles-para-el-campeonato-de-espa%C3%B1a",
    },
    {
      type: "article",
      label: "Anuncio de la selección de Madrid",
      url: "https://fbm.es/noticia-123-13669/selecci%C3%B3n-cadete-masculina-2027",
    },
    {
      type: "social-media",
      label: "Anuncio de la selección de Cataluña",
      url: "https://x.com/FCBQ/status/2133172736658727306",
    },
    {
      type: "social-media",
      label: "Anuncio de la selección de la C. Valenciana",
      url: "https://x.com/fbcv_es/status/2132738810379124867",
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
