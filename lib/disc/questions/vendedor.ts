import type { Question } from "../types";

export const vendedorQuestions: Question[] = [
  {
    id: 1,
    prompt: "Cuando tienes que cerrar una venta difícil, tú...",
    options: [
      { axis: "D", text: "Vas directo al grano y presionas para decidir" },
      { axis: "I", text: "Usas tu entusiasmo para motivar al cliente" },
      { axis: "S", text: "Escuchas y buscas consenso antes de actuar" },
      { axis: "C", text: "Preparas argumentos detallados y datos sólidos" },
    ],
  },
  {
    id: 2,
    prompt: "En una reunión de equipo comercial, normalmente...",
    options: [
      { axis: "D", text: "Tomas la palabra y marcas el ritmo" },
      { axis: "I", text: "Animas al grupo y generas buen ambiente" },
      { axis: "S", text: "Apoyas las ideas de los demás y colaboras" },
      { axis: "C", text: "Aportas análisis y corriges errores de datos" },
    ],
  },
  {
    id: 3,
    prompt: "¿Cómo describes tu estilo de comunicación con clientes?",
    options: [
      { axis: "D", text: "Directo, breve y centrado en resultados" },
      { axis: "I", text: "Cálido, expresivo y con mucha energía" },
      { axis: "S", text: "Paciente, empático y sin prisa" },
      { axis: "C", text: "Preciso, estructurado y con pruebas" },
    ],
  },
  {
    id: 4,
    prompt: "Cuando un cliente te pone objeciones, lo primero que haces es...",
    options: [
      { axis: "D", text: "Rebatirlas con firmeza y seguir adelante" },
      { axis: "I", text: "Usar el humor o una historia para suavizarlas" },
      { axis: "S", text: "Escuchar sin interrumpir y buscar el acuerdo" },
      { axis: "C", text: "Pedir tiempo para responder con datos exactos" },
    ],
  },
  {
    id: 5,
    prompt: "Tu mayor fortaleza como vendedor es...",
    options: [
      { axis: "D", text: "Cerrar ventas y cumplir objetivos bajo presión" },
      { axis: "I", text: "Crear relaciones rápidas y generar confianza" },
      { axis: "S", text: "Fidelizar clientes a largo plazo" },
      { axis: "C", text: "Conocer el producto mejor que nadie" },
    ],
  },
  {
    id: 6,
    prompt: "Cuando el pipeline está flojo, tú...",
    options: [
      { axis: "D", text: "Llamas sin miedo a prospectos fríos" },
      { axis: "I", text: "Organizas un evento o activación para generar ruido" },
      { axis: "S", text: "Retomas contactos de clientes anteriores" },
      { axis: "C", text: "Revisas los datos para identificar dónde está el fallo" },
    ],
  },
  {
    id: 7,
    prompt: "¿Cómo reaccionas cuando un cliente cancela en el último momento?",
    options: [
      { axis: "D", text: "Lo ves como un reto y buscas otra cita ese mismo día" },
      { axis: "I", text: "Lo llamas para entender qué pasó y mantener la relación" },
      { axis: "S", text: "Le das espacio y esperas a que esté listo" },
      { axis: "C", text: "Analizas si hubo señales que no detectaste" },
    ],
  },
  {
    id: 8,
    prompt: "En la presentación de un producto, tú...",
    options: [
      { axis: "D", text: "Vas al beneficio principal y evitas rodeos" },
      { axis: "I", text: "Cuentas historias y ejemplos que enganchan" },
      { axis: "S", text: "Adaptas el ritmo a lo que el cliente necesita" },
      { axis: "C", text: "Cubres cada característica con precisión" },
    ],
  },
  {
    id: 9,
    prompt: "Tu punto débil más habitual en ventas es...",
    options: [
      { axis: "D", text: "Perder la paciencia con clientes indecisos" },
      { axis: "I", text: "Hablar demasiado y no escuchar suficiente" },
      { axis: "S", text: "Evitar conflictos aunque el cliente no tenga razón" },
      { axis: "C", text: "Dudar antes de cerrar por falta de seguridad" },
    ],
  },
  {
    id: 10,
    prompt: "¿Qué valoras más en un CRM?",
    options: [
      { axis: "D", text: "Que me deje actuar rápido y sin burocracia" },
      { axis: "I", text: "Que me recuerde cuándo contactar y mantener relaciones" },
      { axis: "S", text: "Que me ayude a dar seguimiento sin perder a nadie" },
      { axis: "C", text: "Que tenga informes detallados y datos fiables" },
    ],
  },
  {
    id: 11,
    prompt: "Cuando tu jefe te da feedback negativo, tú...",
    options: [
      { axis: "D", text: "Lo escuchas, decides si es útil y sigues adelante" },
      { axis: "I", text: "Necesitas un momento para procesarlo emocionalmente" },
      { axis: "S", text: "Lo tomas con calma y buscas mejorar poco a poco" },
      { axis: "C", text: "Lo analizas con detalle para entender exactamente qué corregir" },
    ],
  },
  {
    id: 12,
    prompt: "¿Cómo prefieres organizar tu semana comercial?",
    options: [
      { axis: "D", text: "Con autonomía total para decidir prioridades" },
      { axis: "I", text: "Con flexibilidad para aprovechar oportunidades espontáneas" },
      { axis: "S", text: "Con rutina estable y relaciones ya establecidas" },
      { axis: "C", text: "Con agenda estructurada y objetivos claros por día" },
    ],
  },
  {
    id: 13,
    prompt: "En un cierre de ventas, tú...",
    options: [
      { axis: "D", text: "Pides la firma directamente y sin rodeos" },
      { axis: "I", text: "Creas urgencia emocional y entusiasmo" },
      { axis: "S", text: "Esperas a que el cliente llegue solo a la decisión" },
      { axis: "C", text: "Revisas punto por punto antes de firmar" },
    ],
  },
  {
    id: 14,
    prompt: "¿Qué tipo de cliente te resulta más fácil?",
    options: [
      { axis: "D", text: "El que quiere decidir rápido y no perder tiempo" },
      { axis: "I", text: "El que disfruta la conversación y conecta contigo" },
      { axis: "S", text: "El que necesita confianza y relación antes de comprar" },
      { axis: "C", text: "El que hace preguntas técnicas y quiere certezas" },
    ],
  },
  {
    id: 15,
    prompt: "Cuando un competidor te quita un cliente, tú...",
    options: [
      { axis: "D", text: "Buscas al siguiente cliente sin darle más vueltas" },
      { axis: "I", text: "Hablas con el cliente perdido para aprender y mantener el vínculo" },
      { axis: "S", text: "Te lo tomas como algo personal y tardas en recuperarte" },
      { axis: "C", text: "Estudias qué hizo el competidor mejor que tú" },
    ],
  },
  {
    id: 16,
    prompt: "¿Qué dice de ti un compañero que te conoce bien?",
    options: [
      { axis: "D", text: "Que eres muy resolutivo pero a veces brusco" },
      { axis: "I", text: "Que eres motivador pero algo desorganizado" },
      { axis: "S", text: "Que eres confiable pero evitas el conflicto" },
      { axis: "C", text: "Que eres muy preciso pero tardas en decidir" },
    ],
  },
  {
    id: 17,
    prompt: "Cuando negocias un precio, tú...",
    options: [
      { axis: "D", text: "Defiendes tu propuesta con firmeza" },
      { axis: "I", text: "Buscas un acuerdo que ambos celebren" },
      { axis: "S", text: "Cedes fácilmente para no tensar la relación" },
      { axis: "C", text: "Justificas el precio con argumentos detallados" },
    ],
  },
  {
    id: 18,
    prompt: "¿Cómo defines el éxito en tu trabajo?",
    options: [
      { axis: "D", text: "Superar los objetivos y ser el número uno" },
      { axis: "I", text: "Tener clientes que te llaman porque les gustas tú" },
      { axis: "S", text: "Tener clientes que llevan años contigo" },
      { axis: "C", text: "Tener el proceso comercial perfectamente documentado" },
    ],
  },
  {
    id: 19,
    prompt: "Antes de una llamada importante, tú...",
    options: [
      { axis: "D", text: "Marcas sin pensar demasiado, la confianza es clave" },
      { axis: "I", text: "Piensas en cómo conectar con esa persona específica" },
      { axis: "S", text: "Repasas los últimos temas tratados con el cliente" },
      { axis: "C", text: "Preparas un guion con los puntos clave y posibles objeciones" },
    ],
  },
  {
    id: 20,
    prompt: "¿Qué es lo que más te frustra en el proceso de ventas?",
    options: [
      { axis: "D", text: "La lentitud y los procesos de decisión eternos" },
      { axis: "I", text: "Los clientes fríos que no enganchan ni conectan" },
      { axis: "S", text: "Los cambios bruscos de relación o de interlocutor" },
      { axis: "C", text: "La falta de datos fiables para tomar decisiones" },
    ],
  },
];
