import type { Question } from "../types";

export const padreQuestions: Question[] = [
  {
    id: 1,
    prompt: "Cuando tu hijo trae una mala nota a casa, tu primera reacción es...",
    options: [
      { axis: "D", text: "Ir directo al grano: qué ha pasado y qué vamos a hacer para cambiarlo" },
      { axis: "I", text: "Animarle para que no se venga abajo y crea en sí mismo" },
      { axis: "S", text: "Escucharle con calma y hacerle saber que estás ahí" },
      { axis: "C", text: "Repasar con él la asignatura para entender qué no ha funcionado" },
    ],
  },
  {
    id: 2,
    prompt: "En un fin de semana tú solo con los niños, normalmente...",
    options: [
      { axis: "D", text: "Organizas un plan concreto y lo ejecutas con ellos" },
      { axis: "I", text: "Improvisas algo divertido que os saque de la rutina" },
      { axis: "S", text: "Hacéis cosas tranquilas juntos, sin prisas" },
      { axis: "C", text: "Planificas actividades pensadas para lo que cada uno disfruta" },
    ],
  },
  {
    id: 3,
    prompt: "¿Cómo describes tu estilo de comunicación con tus hijos?",
    options: [
      { axis: "D", text: "Claro, firme y sin medias tintas" },
      { axis: "I", text: "Cercano, divertido y con mucha energía" },
      { axis: "S", text: "Tranquilo, pausado y siempre accesible" },
      { axis: "C", text: "Preciso, cuidadoso y muy atento a lo que dicen" },
    ],
  },
  {
    id: 4,
    prompt: "Cuando tu hijo hace una trastada, tú...",
    options: [
      { axis: "D", text: "Le dices al momento lo que está bien y lo que no" },
      { axis: "I", text: "Usas el humor y luego le explicas por qué no se hace así" },
      { axis: "S", text: "Te sientas con él sin enfadarte y habláis del tema" },
      { axis: "C", text: "Le preguntas qué pensaba cuando lo hacía para entenderle" },
    ],
  },
  {
    id: 5,
    prompt: "A la hora de enseñarle algo nuevo (montar en bici, cocinar, etc.) tú...",
    options: [
      { axis: "D", text: "Vas al grano: así se hace, prueba" },
      { axis: "I", text: "Lo conviertes en un juego entre los dos" },
      { axis: "S", text: "Le acompañas con paciencia, sin presionar" },
      { axis: "C", text: "Le explicas el paso a paso con detalle antes de que lo intente" },
    ],
  },
  {
    id: 6,
    prompt: "Cuando tu hijo te desobedece delante de otras personas, tú...",
    options: [
      { axis: "D", text: "Cortas la conducta al instante aunque haya gente delante" },
      { axis: "I", text: "Tiras de humor para reconducir sin crear escena" },
      { axis: "S", text: "Te lo guardas para hablarlo a solas después" },
      { axis: "C", text: "Observas la situación para entender qué está pasando" },
    ],
  },
  {
    id: 7,
    prompt: "¿Cómo muestras afecto a tus hijos?",
    options: [
      { axis: "D", text: "Con frases breves de reconocimiento cuando hacen algo bien" },
      { axis: "I", text: "Con juegos, bromas, choques de manos y mucho contacto" },
      { axis: "S", text: "Con presencia tranquila, estando ahí siempre que lo necesitan" },
      { axis: "C", text: "Con gestos pensados para cada uno según lo que le gusta" },
    ],
  },
  {
    id: 8,
    prompt: "Después de un día muy exigente en el trabajo, cuando llegas a casa...",
    options: [
      { axis: "D", text: "Sacas fuerzas y resuelves lo que haya que resolver" },
      { axis: "I", text: "Cuentas cómo ha ido el día y buscas desconectar con ellos" },
      { axis: "S", text: "Necesitas un rato de silencio antes de estar al 100%" },
      { axis: "C", text: "Haces balance mental del día antes de volver a la familia" },
    ],
  },
  {
    id: 9,
    prompt: "¿Qué dirían tus hijos que es lo mejor de ti como padre?",
    options: [
      { axis: "D", text: "Que les das seguridad y saben a qué atenerse" },
      { axis: "I", text: "Que contigo se ríen y lo pasan genial" },
      { axis: "S", text: "Que siempre estás ahí cuando te necesitan" },
      { axis: "C", text: "Que les explicas las cosas y les enseñas a pensar" },
    ],
  },
  {
    id: 10,
    prompt: "Cuando tu hijo quiere hacer algo peligroso o arriesgado, tú...",
    options: [
      { axis: "D", text: "Le dices que no y punto, sin negociación" },
      { axis: "I", text: "Buscas una versión más segura pero igual de divertida" },
      { axis: "S", text: "Le escuchas, y si lo valoras posible, le acompañas tú" },
      { axis: "C", text: "Le explicas concretamente qué riesgos tiene y decidís juntos" },
    ],
  },
  {
    id: 11,
    prompt: "Cuando hay un conflicto fuerte entre tus hijos, tú...",
    options: [
      { axis: "D", text: "Cortas la discusión y repartes responsabilidades con firmeza" },
      { axis: "I", text: "Les haces hablar de cómo se siente cada uno" },
      { axis: "S", text: "Les dejas que se enfríen antes de intervenir" },
      { axis: "C", text: "Reconstruyes qué ha pasado paso a paso para resolverlo justo" },
    ],
  },
  {
    id: 12,
    prompt: "¿Cómo gestionas tu propio estrés cuando lo llevas a casa?",
    options: [
      { axis: "D", text: "Lo aparco y me centro en lo que toca ahora" },
      { axis: "I", text: "Lo comparto con mi pareja o con los niños si toca" },
      { axis: "S", text: "Busco un rato de calma antes de estar disponible" },
      { axis: "C", text: "Pienso qué está generándolo y decido cómo resolverlo" },
    ],
  },
  {
    id: 13,
    prompt: "Cuando tu hijo te pide ayuda con los deberes, tú...",
    options: [
      { axis: "D", text: "Le das la respuesta corta y le dejas que siga solo" },
      { axis: "I", text: "Se lo explicas con ejemplos divertidos para que enganche" },
      { axis: "S", text: "Te sientas con él sin prisa hasta que lo entienda" },
      { axis: "C", text: "Le haces preguntas para que llegue él a la respuesta" },
    ],
  },
  {
    id: 14,
    prompt: "A la hora de negociar un castigo o una consecuencia, tú...",
    options: [
      { axis: "D", text: "La decisión no se negocia, el castigo es el que dijiste" },
      { axis: "I", text: "Buscas entenderle y ajustar si tiene argumentos válidos" },
      { axis: "S", text: "Cedes si ves que ha hecho un esfuerzo sincero" },
      { axis: "C", text: "Revisas con él si la consecuencia fue proporcional o no" },
    ],
  },
  {
    id: 15,
    prompt: "Cuando tu hijo está triste y no te dice por qué, tú...",
    options: [
      { axis: "D", text: "Le preguntas directo qué le pasa y buscas arreglarlo" },
      { axis: "I", text: "Le animas con algo que sabes que le gusta" },
      { axis: "S", text: "Te sientas cerca sin presionar hasta que él se abra" },
      { axis: "C", text: "Observas su comportamiento para entender qué ha podido pasar" },
    ],
  },
  {
    id: 16,
    prompt: "¿Qué es lo que más te cuesta como padre?",
    options: [
      { axis: "D", text: "Bajar el ritmo cuando ellos necesitan más tiempo" },
      { axis: "I", text: "Ser firme con las normas cuando les veo mal" },
      { axis: "S", text: "Abordar los temas difíciles cuando hace falta" },
      { axis: "C", text: "No pasarme analizando y dejarles simplemente ser niños" },
    ],
  },
  {
    id: 17,
    prompt: "Cuando tu pareja y tú no coincidís en cómo educar, tú...",
    options: [
      { axis: "D", text: "Defiendes tu criterio con argumentos claros" },
      { axis: "I", text: "Intentas que lleguéis a un punto medio sin tensión" },
      { axis: "S", text: "Cedes en cosas pequeñas para mantener la armonía" },
      { axis: "C", text: "Analizáis juntos qué funciona mejor para cada hijo" },
    ],
  },
  {
    id: 18,
    prompt: "En un momento de calma por la noche con tu hijo, tú...",
    options: [
      { axis: "D", text: "Le recuerdas lo orgulloso que estás de él" },
      { axis: "I", text: "Le haces reír contándole alguna anécdota tuya" },
      { axis: "S", text: "Te quedas con él un rato acompañándole en silencio" },
      { axis: "C", text: "Le preguntas qué es lo que más le ha gustado del día" },
    ],
  },
  {
    id: 19,
    prompt: "Cuando tu hijo te desafía abiertamente, tú...",
    options: [
      { axis: "D", text: "Le paras los pies en ese momento con claridad" },
      { axis: "I", text: "Le dices cómo te sientes y reconducís la conversación" },
      { axis: "S", text: "Evitas el choque frontal y retomáis el tema más tarde" },
      { axis: "C", text: "Entiendes qué le ha llevado a esa actitud antes de reaccionar" },
    ],
  },
  {
    id: 20,
    prompt: "Si tus hijos tuvieran que definirte como padre en una palabra, dirían...",
    options: [
      { axis: "D", text: "Firme" },
      { axis: "I", text: "Divertido" },
      { axis: "S", text: "Presente" },
      { axis: "C", text: "Sabio" },
    ],
  },
];
