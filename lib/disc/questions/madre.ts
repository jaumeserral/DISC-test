import type { Question } from "../types";

export const madreQuestions: Question[] = [
  {
    id: 1,
    prompt: "Cuando tu hijo desobedece una norma clara que ya habíais hablado, tú...",
    options: [
      { axis: "D", text: "Le marcas la consecuencia sin rodeos y sin negociar" },
      { axis: "I", text: "Le explicas con emoción por qué te ha dolido esa actitud" },
      { axis: "S", text: "Mantienes la calma y le recuerdas con paciencia el acuerdo" },
      { axis: "C", text: "Le preguntas qué pasó para entender qué le llevó a desobedecer" },
    ],
  },
  {
    id: 2,
    prompt: "En una discusión fuerte entre hermanos, lo primero que haces es...",
    options: [
      { axis: "D", text: "Cortar la pelea de inmediato y poner un límite claro" },
      { axis: "I", text: "Bajar la tensión con cercanía física y palabras afectivas" },
      { axis: "S", text: "Darles espacio para que se calmen y luego hablarlo juntos" },
      { axis: "C", text: "Observar qué está pasando antes de intervenir" },
    ],
  },
  {
    id: 3,
    prompt: "¿Cómo describes tu estilo de comunicación con tus hijos?",
    options: [
      { axis: "D", text: "Directo, claro y sin dar demasiadas vueltas" },
      { axis: "I", text: "Cálido, expresivo y muy emocional" },
      { axis: "S", text: "Paciente, calmado y siempre disponible" },
      { axis: "C", text: "Reflexivo, cuidadoso con las palabras y los matices" },
    ],
  },
  {
    id: 4,
    prompt: "Cuando tu hijo llora por algo que a ti te parece poca cosa, tú...",
    options: [
      { axis: "D", text: "Le ayudas a relativizar y a seguir adelante" },
      { axis: "I", text: "Te pones a su altura y le das mucho afecto y consuelo" },
      { axis: "S", text: "Te quedas con él en silencio hasta que se calma" },
      { axis: "C", text: "Intentas entender qué está detrás realmente del llanto" },
    ],
  },
  {
    id: 5,
    prompt: "A la hora de poner límites de pantallas, tú...",
    options: [
      { axis: "D", text: "Defines la norma y no la negocias" },
      { axis: "I", text: "Propones actividades juntas más atractivas que la pantalla" },
      { axis: "S", text: "Vas estableciendo la rutina poco a poco, con constancia" },
      { axis: "C", text: "Investigas qué es saludable para su edad y lo argumentas" },
    ],
  },
  {
    id: 6,
    prompt: "Cuando tu hijo te contesta mal, tu primera reacción es...",
    options: [
      { axis: "D", text: "Frenarle en seco y hacerle saber que eso no se tolera" },
      { axis: "I", text: "Sentirte herida y decírselo para que lo vea" },
      { axis: "S", text: "Respirar, no entrar al choque y retomarlo más tarde" },
      { axis: "C", text: "Pensar qué le ha pasado hoy para reaccionar así" },
    ],
  },
  {
    id: 7,
    prompt: "¿Cómo sueles mostrar afecto en el día a día?",
    options: [
      { axis: "D", text: "Con frases breves pero contundentes de orgullo y apoyo" },
      { axis: "I", text: "Con abrazos, besos, palabras dulces y mucho contacto" },
      { axis: "S", text: "Con presencia constante y gestos pequeños de cuidado" },
      { axis: "C", text: "Con detalles pensados específicamente para cada hijo" },
    ],
  },
  {
    id: 8,
    prompt: "Cuando estás agotada y aún quedan horas de tareas con los niños, tú...",
    options: [
      { axis: "D", text: "Aprietas los dientes y sacas adelante lo que toca" },
      { axis: "I", text: "Les dices cómo te sientes y buscáis hacerlo en equipo" },
      { axis: "S", text: "Bajas el ritmo y aceptas que hoy no llegas a todo" },
      { axis: "C", text: "Organizas mentalmente qué es imprescindible y qué puede esperar" },
    ],
  },
  {
    id: 9,
    prompt: "¿Qué tipo de madre dirían tus hijos que eres?",
    options: [
      { axis: "D", text: "La que deja claro lo que está bien y lo que no" },
      { axis: "I", text: "La que siempre les hace sentir queridos y especiales" },
      { axis: "S", text: "La que está siempre ahí, pase lo que pase" },
      { axis: "C", text: "La que les entiende mejor que nadie" },
    ],
  },
  {
    id: 10,
    prompt: "En una rabieta en medio del supermercado, tú...",
    options: [
      { axis: "D", text: "Sales del supermercado y pones el límite con firmeza" },
      { axis: "I", text: "Bajas a su altura y hablas con él hasta que conecta contigo" },
      { axis: "S", text: "Esperas a que se calme sin perder los nervios" },
      { axis: "C", text: "Analizas qué ha detonado la rabieta para evitarlo la próxima vez" },
    ],
  },
  {
    id: 11,
    prompt: "Cuando tu hijo no quiere ir al colegio, tú...",
    options: [
      { axis: "D", text: "Le dices que hay cosas que no se discuten y le llevas" },
      { axis: "I", text: "Hablas con él del corazón para entender cómo se siente" },
      { axis: "S", text: "Le acompañas con calma y le das seguridad en el trayecto" },
      { axis: "C", text: "Investigas si hay algo concreto que le esté pasando" },
    ],
  },
  {
    id: 12,
    prompt: "¿Cómo gestionas tu propio estrés como madre?",
    options: [
      { axis: "D", text: "Vas al grano: soluciono lo que me sobrecarga y sigo" },
      { axis: "I", text: "Llamo a alguien de confianza y me desahogo" },
      { axis: "S", text: "Busco silencio y un momento para mí, sin prisa" },
      { axis: "C", text: "Analizo qué está causando el estrés y lo reorganizo" },
    ],
  },
  {
    id: 13,
    prompt: "Cuando tu hijo te miente, tú...",
    options: [
      { axis: "D", text: "Le confrontas directamente con la verdad" },
      { axis: "I", text: "Le dices lo triste que te pone que no te diga la verdad" },
      { axis: "S", text: "Le das un espacio seguro para que pueda contarlo sin miedo" },
      { axis: "C", text: "Buscas entender por qué ha sentido la necesidad de mentir" },
    ],
  },
  {
    id: 14,
    prompt: "A la hora de organizar la rutina de casa, tú...",
    options: [
      { axis: "D", text: "Marco yo las reglas y cada uno sabe qué toca" },
      { axis: "I", text: "Lo convierto en algo divertido y en familia" },
      { axis: "S", text: "Voy construyendo la rutina con constancia día a día" },
      { axis: "C", text: "Diseño un sistema claro con horarios y responsabilidades" },
    ],
  },
  {
    id: 15,
    prompt: "Cuando tu hijo viene con una mala nota o un problema en el cole, tú...",
    options: [
      { axis: "D", text: "Vas directa a qué hay que hacer para remontarlo" },
      { axis: "I", text: "Le das ánimo y le recuerdas lo capaz que es" },
      { axis: "S", text: "Le escuchas sin juzgar y le dices que estás con él" },
      { axis: "C", text: "Repasas con él qué ha pasado para entenderlo bien" },
    ],
  },
  {
    id: 16,
    prompt: "¿Qué es lo que más te cuesta como madre?",
    options: [
      { axis: "D", text: "Bajar el ritmo cuando los niños necesitan más pausa" },
      { axis: "I", text: "Mantener los límites cuando me duele decir que no" },
      { axis: "S", text: "Poner el conflicto encima de la mesa aunque haga falta" },
      { axis: "C", text: "Soltar el análisis y simplemente disfrutar el momento" },
    ],
  },
  {
    id: 17,
    prompt: "Cuando otros adultos opinan sobre cómo educas a tus hijos, tú...",
    options: [
      { axis: "D", text: "Defiendes tu postura con firmeza" },
      { axis: "I", text: "Lo tomas con ligereza y tiras de humor" },
      { axis: "S", text: "Les escuchas con educación aunque no compartas" },
      { axis: "C", text: "Analizas si algo de lo que dicen tiene sentido aplicable" },
    ],
  },
  {
    id: 18,
    prompt: "En un momento de cariño con tu hijo por la noche, tú...",
    options: [
      { axis: "D", text: "Le recuerdas lo orgullosa que estás de él y lo dejas descansar" },
      { axis: "I", text: "Le abrazas fuerte y le dices todo lo que le quieres" },
      { axis: "S", text: "Te quedas un rato en silencio acompañándole hasta que se duerme" },
      { axis: "C", text: "Le preguntas por su día y escuchas cada detalle" },
    ],
  },
  {
    id: 19,
    prompt: "Cuando tu hijo te pide algo que no vas a darle, tú...",
    options: [
      { axis: "D", text: "Le dices que no de forma clara y cierras el tema" },
      { axis: "I", text: "Le explicas con cariño los motivos y buscas alternativas" },
      { axis: "S", text: "Le acompañas en la frustración sin ceder" },
      { axis: "C", text: "Le argumentas por qué no, paso por paso" },
    ],
  },
  {
    id: 20,
    prompt: "Si tuvieras que describir en una frase tu forma de ser madre, dirías...",
    options: [
      { axis: "D", text: "Soy la que marca el rumbo y da seguridad con firmeza" },
      { axis: "I", text: "Soy la que conecta con sus emociones y les llena de amor" },
      { axis: "S", text: "Soy la base estable que nunca se mueve del sitio" },
      { axis: "C", text: "Soy la que les entiende y les ayuda a entenderse" },
    ],
  },
];
