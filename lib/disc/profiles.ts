import type { Axis, Profile, Role } from "./types";

const madreProfiles: Record<Axis, Profile> = {
  D: {
    axis: "D",
    name: "Madre directiva",
    description:
      "Clara, exigente y con autoridad natural. Sabes marcar el rumbo y dar seguridad a tus hijos con límites firmes. En casa se sabe a qué atenerse. Riesgo: puedes parecer fría o rígida cuando los niños necesitan más cercanía emocional.",
    tips: [
      "Reserva momentos diarios de ternura sin objetivo ni corrección, solo conexión",
      "Antes de pedir cambios, reconoce en voz alta lo que tu hijo ya hace bien",
      "Tu firmeza es un regalo — añádele tono suave y contacto físico para que no se perciba como distancia",
    ],
  },
  I: {
    axis: "I",
    name: "Madre conectora",
    description:
      "Cálida, expresiva y muy presente emocionalmente. Tus hijos se sienten queridos, vistos y acompañados. Creas un clima afectivo potente. Riesgo: te cuesta mantener los límites firmes cuando verlos frustrados te duele.",
    tips: [
      "Establece pocas normas pero no negociables — la consistencia da más seguridad que el afecto solo",
      "Antes de ceder, respira y recuerda que decir no también es cuidarles",
      "Separa la emoción del momento del límite: puedes validar cómo se sienten y mantener la norma a la vez",
    ],
  },
  S: {
    axis: "S",
    name: "Madre contenedora",
    description:
      "Paciente, estable y muy segura para tus hijos. Eres la base que no se mueve: les das espacio, tiempo y presencia. Riesgo: evitas el conflicto aunque sea necesario, y a veces los temas importantes se quedan sin abordar.",
    tips: [
      "Cuando notes que estás evitando un tema, date un plazo corto para abordarlo — esperar demasiado no lo hace más fácil",
      "Practica decir lo incómodo con cariño pero sin rodeos: tus hijos lo necesitan tanto como la calma",
      "Tu presencia es tu gran fortaleza — añádele tu voz cuando haga falta marcar rumbo",
    ],
  },
  C: {
    axis: "C",
    name: "Madre analítica",
    description:
      "Observadora, metódica y profunda. Entiendes a tus hijos mejor que nadie porque prestas atención a cada detalle y cada cambio. Riesgo: puedes sobreanalizar todo y transmitir ansiedad o exceso de control a los niños.",
    tips: [
      "Confía en tu intuición además de en tus observaciones — los niños leen el nerviosismo interno",
      "Fija un umbral de información suficiente para decidir y actúa, aunque no tengas todos los datos",
      "Reserva momentos de disfrute sin evaluar, sin corregir: solo estar con ellos sin agenda",
    ],
  },
};

const padreProfiles: Record<Axis, Profile> = {
  D: {
    axis: "D",
    name: "Padre directivo",
    description:
      "Firme, directo y con autoridad natural. Das seguridad y marcas el rumbo. Tus hijos saben que contigo las cosas están bajo control. Riesgo: puedes resultar distante o poco accesible cuando los niños necesitan más cercanía emocional.",
    tips: [
      "Busca a diario un momento de conexión sin corrección — compartir una risa, un juego, una conversación tonta",
      "Pon el mismo foco en reconocer lo bueno que en corregir lo que falla",
      "Tu firmeza transmite seguridad — acompáñala con contacto físico y mirada para que no se lea como dureza",
    ],
  },
  I: {
    axis: "I",
    name: "Padre conector",
    description:
      "Cercano, divertido y con mucha energía. Tus hijos disfrutan contigo, se ríen, conectan. Generas un clima familiar muy vivo. Riesgo: te cuesta mantener los límites cuando ves que se ponen tristes o enfadados.",
    tips: [
      "Define tres normas clave y no las negocies — la alegría convive con la firmeza",
      "Separa ser su amigo de ser su padre: el afecto no se pierde por poner un no claro",
      "Cuando cedas, pregúntate si es por ellos o por evitarte el mal trago de sostener el no",
    ],
  },
  S: {
    axis: "S",
    name: "Padre contenedor",
    description:
      "Tranquilo, paciente y siempre presente. Eres la roca en la que tus hijos se apoyan. Les acompañas sin prisas. Riesgo: evitas el conflicto aunque haga falta, y a veces los problemas importantes se arrastran sin resolverse.",
    tips: [
      "Cuando detectes un tema difícil, abordalo pronto — esperar lo alimenta",
      "Decir lo incómodo con calma sigue siendo decirlo: tus hijos necesitan también tu voz cuando hay que cortar",
      "Tu estabilidad es oro — complétala con iniciativa cuando la situación lo pide",
    ],
  },
  C: {
    axis: "C",
    name: "Padre analítico",
    description:
      "Observador, reflexivo y profundo. Les explicas el mundo, les enseñas a pensar y les entiendes en detalle. Riesgo: puedes quedarte en el análisis y perder los momentos de disfrute espontáneo con ellos.",
    tips: [
      "Practica responder desde el instinto además de desde el análisis — a veces lo que tus hijos necesitan es presencia rápida",
      "Reserva ratos sin objetivo pedagógico: jugar sin enseñar, estar sin explicar",
      "Tu capacidad de entenderles es un regalo — acompáñala con muestras claras y frecuentes de afecto",
    ],
  },
};

const vendedorProfiles: Record<Axis, Profile> = {
  D: {
    axis: "D",
    name: "Dominante — El vendedor ejecutor",
    description:
      "Orientado a resultados, directo y sin miedo al conflicto. Cerrador nato, actúa rápido, no le afectan los rechazos. Riesgo: puede atropellar al cliente si no calibra el ritmo.",
    tips: [
      "Practica la escucha activa antes de presentar tu solución",
      "Deja que el cliente llegue a las conclusiones — no siempre hay que decirlo todo",
      "Tu velocidad es una ventaja, úsala en el cierre, no en el diagnóstico",
    ],
  },
  I: {
    axis: "I",
    name: "Influyente — El vendedor conector",
    description:
      "Carismático, entusiasta, crea rapport en minutos. Vende desde la emoción y la relación. Riesgo: promete más de lo que puede dar y pierde el seguimiento.",
    tips: [
      "Implementa un sistema de seguimiento riguroso",
      "Después de conectar, guía la conversación hacia el cierre concreto",
      "Escucha el doble de lo que hablas",
    ],
  },
  S: {
    axis: "S",
    name: "Estable — El vendedor fidelizador",
    description:
      "Paciente, empático, excelente con clientes de largo recorrido. Construye confianza genuina. Riesgo: evita el conflicto y deja pasar oportunidades de cierre.",
    tips: [
      "Aprende técnicas de cierre directo — no es agresión, es respeto al tiempo del cliente",
      "Practica con objeciones en entorno seguro",
      "Tu fortaleza está en la fidelización: potencia el upselling con clientes actuales",
    ],
  },
  C: {
    axis: "C",
    name: "Concienzudo — El vendedor experto",
    description:
      "Analítico, preciso, dominio profundo del producto. Los clientes técnicos lo adoran. Riesgo: sobreanálisis y dificultad para cerrar.",
    tips: [
      "Fija un umbral de información suficiente — no hace falta saberlo todo para cerrar",
      "Trabaja el lenguaje emocional con clientes no técnicos",
      "Usa tus datos como herramienta de persuasión, no solo de descripción",
    ],
  },
};

const coachProfiles: Record<Axis, Profile> = {
  D: {
    axis: "D",
    name: "Dominante — El coach catalizador",
    description:
      "Orientado a resultados y a la acción. Presencia fuerte que mueve al cliente bloqueado. No le da miedo nombrar lo que otros evitan. Riesgo: puede adelantarse al ritmo del cliente.",
    tips: [
      "Practica quedarte en la pregunta más tiempo antes de intervenir",
      "El cliente necesita sentir que es suyo el avance, no tuyo",
      "Tu capacidad de confrontar es un regalo — envuélvelo con más cuidado relacional",
    ],
  },
  I: {
    axis: "I",
    name: "Influyente — El coach energizador",
    description:
      "Conecta con facilidad, genera entusiasmo, crea sesiones memorables. Riesgo: puede llenar el espacio con su presencia y dejar poco sitio al proceso interno del cliente.",
    tips: [
      "Practica el silencio como herramienta consciente, no como incomodidad",
      "Después de una pregunta poderosa, espera — no rellenes con otra pregunta",
      "Diseña un sistema de seguimiento entre sesiones para no perder el hilo",
    ],
  },
  S: {
    axis: "S",
    name: "Estable — El coach contenedor",
    description:
      "Crea el espacio más seguro que muchos clientes han experimentado. Escucha profunda. Riesgo: evita la confrontación necesaria y puede sostener demasiado tiempo un proceso que ya pide acción.",
    tips: [
      "Desarrolla tu capacidad de feedback directo — decirlo con cariño no lo hace menos verdad",
      "Practica cerrar bucles: cuando el cliente lleva tres sesiones en el mismo punto, nómbralo",
      "Tu contención es tu mayor activo — aprende también a soltar cuando el cliente ya está listo",
    ],
  },
  C: {
    axis: "C",
    name: "Concienzudo — El coach analítico",
    description:
      "Observa patrones que otros no ven. Preguntas que van al fondo. Sus clientes se entienden mejor. Riesgo: puede quedarse en el análisis y perder el momentum emocional.",
    tips: [
      "Confía en tu intuición además de en tu análisis — a veces el dato más importante no se puede medir",
      "Practica intervenciones cortas: una pregunta potente vale más que tres seguidas",
      "Trabaja la parte comercial de forma sistemática — tienes el perfil para hacerla muy bien si la tratas como un proceso",
    ],
  },
};

export const profiles: Record<Role, Record<Axis, Profile>> = {
  madre: madreProfiles,
  padre: padreProfiles,
  vendedor: vendedorProfiles,
  coach: coachProfiles,
};

export function getProfile(role: Role, axis: Axis): Profile {
  return profiles[role][axis];
}
