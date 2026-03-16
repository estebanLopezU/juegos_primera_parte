import { Level } from './types';

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "Primeros Pasos",
    description: "¡Bienvenido a LabGIT! Tu objetivo es llegar a la bandera dorada. Usa el comando 'avanzar()' para moverte.",
    concept: "Secuencias",
    grid: [
      [1, 1, 1, 1, 1],
      [1, 3, 0, 2, 1],
      [1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE'],
    hints: [
      "Solo necesitas avanzar dos veces.",
      "Haz clic en el botón 'avanzar()' en el panel de comandos."
    ],
    tutorial: {
      steps: [
        "Haz clic en 'avanzar()' dos veces para añadir los comandos.",
        "Presiona el botón 'EJECUTAR' para ver al robot moverse.",
        "Llega a la bandera para completar el nivel."
      ]
    }
  },
  {
    id: 2,
    title: "Tesoro Escondido",
    description: "¡Hay monedas en el camino! Recógelas todas antes de llegar a la meta.",
    concept: "Objetivos Secundarios",
    grid: [
      [1, 1, 1, 1, 1, 1],
      [1, 3, 4, 4, 2, 1],
      [1, 1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE'],
    hints: [
      "Avanza tres veces para recoger las dos monedas y llegar a la meta.",
      "Las monedas se recogen automáticamente al pasar sobre ellas."
    ],
    tutorial: {
      steps: [
        "Las monedas (iconos dorados) son objetivos secundarios.",
        "Recógelas pasando sobre ellas con el comando 'avanzar()'.",
        "Intenta recoger todas las monedas de cada nivel para obtener la máxima puntuación."
      ]
    }
  },
  {
    id: 3,
    title: "El Gran Salto",
    description: "Hay abismos en el camino. Usa 'saltar()' para saltar sobre ellos. ¡Cuidado con no caer!",
    concept: "Nuevas Habilidades",
    grid: [
      [1, 1, 1, 1, 1, 1, 1],
      [1, 3, 5, 0, 5, 2, 1],
      [1, 1, 1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE', 'JUMP'],
    hints: [
      "El comando 'saltar()' te mueve dos espacios hacia adelante.",
      "Úsalo para saltar sobre los espacios marcados como 'void'."
    ],
    tutorial: {
      steps: [
        "El comando 'saltar()' te permite saltar sobre abismos (zonas oscuras).",
        "A diferencia de 'avanzar()', 'saltar()' te mueve 2 espacios hacia adelante.",
        "Asegúrate de tener un espacio seguro donde aterrizar."
      ]
    }
  },
  {
    id: 4,
    title: "Laberinto de Giros",
    description: "Ahora tienes control total. Usa giros a la izquierda y derecha para navegar.",
    concept: "Navegación Completa",
    grid: [
      [1, 1, 1, 1, 1],
      [1, 3, 0, 1, 1],
      [1, 1, 0, 4, 1],
      [1, 1, 0, 2, 1],
      [1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE', 'TURN_RIGHT', 'TURN_LEFT'],
    hints: [
      "Gira a la derecha para bajar.",
      "No olvides recoger la moneda antes de la meta."
    ],
    tutorial: {
      steps: [
        "Los comandos de giro no mueven al robot, solo cambian su dirección.",
        "Usa 'girarDerecha()' o 'girarIzquierda()' para orientarte hacia tu objetivo.",
        "Después de girar, recuerda usar 'avanzar()' para moverte en esa nueva dirección."
      ]
    }
  },
  {
    id: 5,
    title: "Bucle de Recolección",
    description: "Usa bucles para recoger una serie de monedas de forma eficiente.",
    concept: "Optimización con Bucles",
    grid: [
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 4, 4, 4, 4, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE', 'REPEAT'],
    hints: [
      "Un bucle de repetir 5 veces con 'avanzar()' dentro es la solución más corta.",
      "¡Eficiencia es clave en la programación!"
    ],
    tutorial: {
      steps: [
        "El comando 'repetir()' es un bucle que ejecuta acciones varias veces.",
        "Para usarlo, primero añade el bloque 'repetir' a tu programa.",
        "Luego, usa los botones pequeños que aparecen DENTRO del bloque para añadir comandos como 'avanzar()'.",
        "Puedes cambiar el número de repeticiones usando el selector en el bloque.",
        "Los bucles ayudan a que tu código sea más corto y elegante."
      ]
    }
  },
  {
    id: 6,
    title: "Escalera de Datos",
    description: "Sube la escalera lógica. Puedes usar un bucle para repetir un patrón de movimiento y giro.",
    concept: "Patrones Repetitivos",
    grid: [
      [1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 1, 1, 1, 1],
      [1, 1, 0, 0, 1, 1, 1],
      [1, 1, 1, 0, 0, 1, 1],
      [1, 1, 1, 1, 0, 2, 1],
      [1, 1, 1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE', 'TURN_RIGHT', 'TURN_LEFT', 'REPEAT'],
    hints: [
      "El patrón es: avanzar, girar a la derecha, avanzar, girar a la izquierda.",
      "Repite ese patrón 2 veces y luego avanza una vez más."
    ],
    tutorial: {
      steps: [
        "A veces, un bucle debe contener una secuencia de varios comandos.",
        "Identifica el patrón que se repite (ej: avanzar, girar, avanzar, girar).",
        "Usa 'repetir()' para automatizar esa secuencia completa."
      ]
    }
  },
  {
    id: 7,
    title: "El Foso Infinito",
    description: "Una serie de abismos bloquean el camino. Usa un bucle con el comando 'saltar()' para cruzarlos todos.",
    concept: "Bucles con Salto",
    grid: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 5, 0, 5, 0, 5, 0, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE', 'JUMP', 'REPEAT'],
    hints: [
      "Cada salto te lleva sobre un foso.",
      "Necesitas saltar 3 veces para llegar al final."
    ],
    tutorial: {
      steps: [
        "Puedes combinar cualquier comando dentro de un bucle.",
        "Aquí, 'repetir()' junto con 'saltar()' te permitirá cruzar múltiples abismos.",
        "Cuenta cuántas veces necesitas repetir la acción para no pasarte de la meta."
      ]
    }
  },
  {
    id: 8,
    title: "Espiral de Código",
    description: "Las monedas están dispuestas en una espiral. Planifica tus giros con cuidado para no chocar con las paredes.",
    concept: "Navegación en Espiral",
    grid: [
      [1, 1, 1, 1, 1, 1, 1],
      [1, 3, 4, 4, 4, 4, 1],
      [1, 1, 1, 1, 1, 4, 1],
      [1, 1, 2, 4, 4, 4, 1],
      [1, 1, 1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE', 'TURN_RIGHT', 'TURN_LEFT', 'REPEAT'],
    hints: [
      "Avanza 4 veces, gira a la derecha, avanza 2 veces, gira a la derecha...",
      "Recoge todas las monedas antes de entrar en la meta."
    ],
    tutorial: {
      steps: [
        "En este nivel, la secuencia de comandos es más larga.",
        "Recuerda que el orden de los comandos en tu editor es el orden en que se ejecutarán.",
        "Si te equivocas, usa el icono de la papelera para borrar un comando específico."
      ]
    }
  },
  {
    id: 9,
    title: "El Laberinto de Cristal",
    description: "Un camino estrecho rodeado de vacío. Un solo error y el sistema se reiniciará.",
    concept: "Precisión Extrema",
    grid: [
      [1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 5, 0, 4, 1],
      [1, 1, 0, 1, 1, 0, 1],
      [1, 1, 5, 1, 1, 0, 1],
      [1, 1, 0, 0, 4, 0, 1],
      [1, 1, 1, 1, 1, 2, 1],
      [1, 1, 1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE', 'TURN_RIGHT', 'TURN_LEFT', 'JUMP', 'REPEAT'],
    hints: [
      "Usa saltar() para cruzar los espacios de vacío (5).",
      "Planifica tu ruta para recoger las monedas y evitar caer."
    ],
    tutorial: {
      steps: [
        "Este nivel requiere combinar todas tus herramientas.",
        "Analiza el mapa antes de empezar a programar.",
        "Recuerda: 'avanzar()' mueve 1 espacio, 'saltar()' mueve 2 espacios."
      ]
    }
  },
  {
    id: 10,
    title: "El Núcleo de LabGIT",
    description: "Has llegado al núcleo. Debes usar todas tus habilidades: saltos, bucles y navegación precisa para alcanzar la meta final.",
    concept: "Maestría en Programación",
    grid: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 4, 5, 0, 4, 5, 0, 4, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 'RIGHT',
    availableCommands: ['MOVE', 'TURN_RIGHT', 'TURN_LEFT', 'JUMP', 'REPEAT'],
    hints: [
      "Este es el desafío final. Combina saltos y movimientos.",
      "Un bucle puede ayudarte a repetir la secuencia de salto y recolección."
    ],
    tutorial: {
      steps: [
        "¡Has llegado al final! Demuestra tu maestría.",
        "Usa un bucle para optimizar la recolección de monedas y saltos.",
        "¡Buena suerte, programador!"
      ]
    }
  }
];
