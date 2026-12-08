import type { Language } from './translations';
import { QUETZAL_FACTS, QUETZAL_WORDS } from './quetzalContent';
import type { QuetzalMood } from './quetzalContent';

export interface QuetzalChatReply {
  text: string;
  subtext?: string;
  mood: QuetzalMood;
  suggestions?: string[];
}

export interface QuetzalChatContext {
  userName?: string;
  currentTab?: string;
}

interface Answer {
  text: string;
  subtext?: string;
}

interface KnowledgeEntry {
  keywords: string[];
  mood?: QuetzalMood;
  answers: Record<Language, Answer>;
}

const DEFAULT_SUGGESTIONS: Record<Language, string[]> = {
  es: [
    '¿Cómo juego?',
    'Dame un dato curioso',
    '¿Qué es el Día de Muertos?',
    '¿Cómo cambio el idioma?',
  ],
  en: [
    'How do I play?',
    'Give me a fun fact',
    'What is the Day of the Dead?',
    'How do I change the language?',
  ],
};

const GREETING_PATTERN =
  /^(hola|holi|hi|hello|hey|buenas|buenos dias|buenas tardes|buenas noches|que tal|what s up|whats up|good morning|good afternoon|good evening)\b/;

const TIME_PATTERN = /\b(que hora|hora es|la hora|what time|time is it|current time)\b/;
const DATE_PATTERN = /\b(que dia es|que fecha|fecha de hoy|what date|what day is|todays date|today s date)\b/;
const MEANING_PATTERN =
  /\b(significa|significado|quiere decir|palabra|como se dice|meaning|word|translate|how do you say)\b/;
const FACT_PATTERN = /\b(dato|datos|curiosidad|curioso|sabias que|fun fact|fact|did you know)\b/;

const WORD_LOOKUP: { aliases: string[]; index: number }[] = [
  { aliases: ['quetzalcoatl'], index: 0 },
  { aliases: ['xochitl', 'flor', 'flower'], index: 1 },
  { aliases: ['papalotl', 'mariposa', 'butterfly'], index: 2 },
  { aliases: ['mexihco', 'mexico', 'ombligo'], index: 3 },
  { aliases: ['axolotl', 'ajolote'], index: 4 },
  { aliases: ['tlazohcamati', 'gracias', 'thank you'], index: 5 },
];

const KNOWLEDGE: KnowledgeEntry[] = [
  {
    keywords: ['quien eres', 'quien es quetzalcoatl', 'que es quetzalcoatl', 'who are you', 'your name', 'tu nombre'],
    mood: 'happy',
    answers: {
      es: {
        text: 'Soy Quetzalcóatl, la Serpiente Emplumada de la mitología mexica. En Ludika soy tu guía para aprender sobre México.',
        subtext: 'Represento la sabiduría, el viento y el conocimiento. ¡Pregúntame lo que quieras!',
      },
      en: {
        text: 'I am Quetzalcoatl, the Feathered Serpent of Mexica mythology. In Ludika I am your guide to learning about Mexico.',
        subtext: 'I represent wisdom, wind and knowledge. Ask me anything!',
      },
    },
  },
  {
    keywords: ['quetzalcoatl', 'serpiente emplumada', 'feathered serpent', 'kukulkan', 'kukulcan'],
    mood: 'wise',
    answers: {
      es: {
        text: 'Quetzalcóatl une la tierra (la serpiente) y el cielo (las plumas). Fue dios del viento, la sabiduría y el conocimiento.',
        subtext: 'En Chichén Itzá, su descenso se dibuja con la luz del sol durante los equinoccios.',
      },
      en: {
        text: 'Quetzalcoatl joins the earth (the serpent) and the sky (the feathers). He was the god of wind, wisdom and knowledge.',
        subtext: 'At Chichen Itza, his descent is drawn by sunlight during the equinoxes.',
      },
    },
  },
  {
    keywords: ['como estas', 'como te va', 'how are you', 'how is it going'],
    mood: 'happy',
    answers: {
      es: {
        text: '¡Muy bien, gracias por preguntar! Listo para acompañarte a descubrir México.',
        subtext: '¿Sobre qué te gustaría aprender hoy?',
      },
      en: {
        text: 'I am doing great, thanks for asking! Ready to help you discover Mexico.',
        subtext: 'What would you like to learn about today?',
      },
    },
  },
  {
    keywords: ['que puedes hacer', 'en que me puedes ayudar', 'como me puedes ayudar', 'what can you do', 'how can you help', 'ayuda', 'help'],
    mood: 'happy',
    answers: {
      es: {
        text: 'Puedo contarte datos de México, explicarte palabras náhuatl, recomendarte trivias y lecciones, y ayudarte a usar la app.',
        subtext: 'Prueba: «Dame un dato curioso», «¿Qué es el Día de Muertos?» o «¿Cómo cambio el idioma?».',
      },
      en: {
        text: 'I can share facts about Mexico, explain Nahuatl words, recommend quizzes and lessons, and help you use the app.',
        subtext: 'Try: "Give me a fun fact", "What is the Day of the Dead?" or "How do I change the language?".',
      },
    },
  },
  {
    keywords: ['como juego', 'como jugar', 'como funciona', 'how do i play', 'how to play', 'how does it work', 'que hago', 'empezar', 'start'],
    mood: 'encouraging',
    answers: {
      es: {
        text: 'En Ludika puedes leer lecciones (+5 puntos), resolver trivias, ganar insignias y seguir tu racha desde Progreso.',
        subtext: 'Usa el menú superior para moverte entre Inicio, Lecciones, Trivias y Progreso.',
      },
      en: {
        text: 'In Ludika you can read lessons (+5 points), solve quizzes, earn badges and track your streak in Progress.',
        subtext: 'Use the top menu to move between Home, Lessons, Quizzes and Progress.',
      },
    },
  },
  {
    keywords: ['trivia', 'trivias', 'quiz', 'quizzes', 'cuestionario', 'reto', 'examen', 'test'],
    mood: 'excited',
    answers: {
      es: {
        text: 'Abre la pestaña «Trivias», elige un área y responde. Cada acierto suma puntos y al final verás tu calificación.',
        subtext: 'Puedes escuchar las preguntas con el botón de voz.',
      },
      en: {
        text: 'Open the "Quizzes" tab, choose an area and answer. Every correct answer earns points and at the end you will see your score.',
        subtext: 'You can listen to the questions with the voice button.',
      },
    },
  },
  {
    keywords: ['leccion', 'lecciones', 'lesson', 'lessons', 'aprender', 'learn', 'estudiar', 'study'],
    mood: 'wise',
    answers: {
      es: {
        text: 'En «Lecciones» encontrarás contenido por área cultural. Al terminar de leer una lección ganas +5 puntos.',
        subtext: 'Filtra por historia, tradiciones, gastronomía, arte y más.',
      },
      en: {
        text: 'In "Lessons" you will find content by cultural area. When you finish reading a lesson you earn +5 points.',
        subtext: 'Filter by history, traditions, food, art and more.',
      },
    },
  },
  {
    keywords: ['progreso', 'puntos', 'racha', 'nivel', 'progress', 'points', 'streak', 'level'],
    mood: 'happy',
    answers: {
      es: {
        text: 'En «Progreso» verás tus puntos, nivel, racha e insignias. La racha crece cuando practicas varios días seguidos.',
        subtext: '¡La constancia es la mejor aliada de tu aprendizaje!',
      },
      en: {
        text: 'In "Progress" you will see your points, level, streak and badges. Your streak grows when you practice several days in a row.',
        subtext: 'Consistency is the best ally for your learning!',
      },
    },
  },
  {
    keywords: ['insignia', 'insignias', 'badge', 'badges', 'logro', 'achievement'],
    mood: 'excited',
    answers: {
      es: {
        text: 'Las insignias se desbloquean al completar trivias, leer lecciones y mantener tu racha.',
        subtext: 'Revisa «Progreso» para ver cuáles ya ganaste.',
      },
      en: {
        text: 'Badges unlock by completing quizzes, reading lessons and keeping your streak.',
        subtext: 'Check "Progress" to see which ones you have already earned.',
      },
    },
  },
  {
    keywords: ['configuracion', 'ajustes', 'idioma', 'espanol', 'language', 'settings', 'cambiar idioma', 'change language', 'switch to english', 'cambiar a ingles'],
    mood: 'wise',
    answers: {
      es: {
        text: 'Toca el engranaje de la barra superior y elige Español o English en «Idioma». El cambio se guarda para tu próxima visita.',
        subtext: 'También puedes ajustar el tamaño de letra y la accesibilidad ahí.',
      },
      en: {
        text: 'Tap the gear in the top bar and choose Español or English under "Language". The change is saved for your next visit.',
        subtext: 'You can also adjust text size and accessibility there.',
      },
    },
  },
  {
    keywords: ['accesibilidad', 'accessibility', 'letra', 'texto grande', 'contraste', 'contrast', 'font', 'text size', 'movimiento', 'motion', 'espaciado', 'spacing'],
    mood: 'wise',
    answers: {
      es: {
        text: 'En el menú del engranaje puedes agrandar la letra, activar alto contraste, reducir el movimiento y ampliar el espaciado de lectura.',
        subtext: 'Tus preferencias se guardan automáticamente.',
      },
      en: {
        text: 'In the gear menu you can enlarge the text, enable high contrast, reduce motion and increase reading spacing.',
        subtext: 'Your preferences are saved automatically.',
      },
    },
  },
  {
    keywords: ['voz', 'voice', 'audio', 'escuchar', 'listen', 'hablar', 'speak'],
    mood: 'curious',
    answers: {
      es: {
        text: 'En las trivias y en mis mensajes hay botones de voz. Si no se escucha, revisa el volumen y que tu navegador tenga una voz en español instalada.',
        subtext: 'La voz la genera el navegador; si grabas pantalla, activa el audio del sistema.',
      },
      en: {
        text: 'Quizzes and my messages have voice buttons. If you cannot hear it, check the volume and make sure your browser has a Spanish voice installed.',
        subtext: 'The voice is generated by the browser; if you record your screen, enable system audio.',
      },
    },
  },
  {
    keywords: ['cuenta', 'account', 'iniciar sesion', 'login', 'registrarse', 'register', 'contrasena', 'password', 'usuario', 'user'],
    mood: 'wise',
    answers: {
      es: {
        text: 'Con tu cuenta guardas puntos, racha e insignias. Usa «Iniciar sesión» o «Registrarse» en la barra superior.',
        subtext: 'Si olvidas tu contraseña, pide apoyo a tu maestro o administrador.',
      },
      en: {
        text: 'Your account saves your points, streak and badges. Use "Log in" or "Sign up" in the top bar.',
        subtext: 'If you forget your password, ask your teacher or administrator for help.',
      },
    },
  },
  {
    keywords: ['administrador', 'admin', 'panel de administracion', 'admin panel', 'gestionar usuarios', 'manage users'],
    mood: 'wise',
    answers: {
      es: {
        text: 'El panel de administración permite gestionar usuarios, lecciones, trivias, categorías y revisar evidencias.',
        subtext: 'Solo las cuentas con rol de administrador pueden acceder.',
      },
      en: {
        text: 'The admin panel lets you manage users, lessons, quizzes, categories and review evidence.',
        subtext: 'Only accounts with the administrator role can access it.',
      },
    },
  },
  {
    keywords: ['dia de muertos', 'day of the dead', 'ofrenda', 'cempasuchil', 'catrina'],
    mood: 'wise',
    answers: {
      es: {
        text: 'El Día de Muertos (1 y 2 de noviembre) honra a los seres queridos con ofrendas de cempasúchil, pan de muerto, velas y fotos.',
        subtext: 'Es Patrimonio Inmaterial de la Humanidad y una celebración llena de color, no de miedo.',
      },
      en: {
        text: 'The Day of the Dead (November 1 and 2) honors loved ones with offerings of marigolds, pan de muerto, candles and photos.',
        subtext: 'It is Intangible Cultural Heritage and a celebration full of color, not fear.',
      },
    },
  },
  {
    keywords: ['independencia', 'independence', 'hidalgo', '1810', 'grito de dolores'],
    mood: 'wise',
    answers: {
      es: {
        text: 'La Independencia de México inició el 16 de septiembre de 1810 con el Grito de Dolores, encabezado por Miguel Hidalgo.',
        subtext: 'Se consumó en 1821 con la entrada del Ejército Trigarante a la Ciudad de México.',
      },
      en: {
        text: 'Mexican Independence began on September 16, 1810 with the Cry of Dolores, led by Miguel Hidalgo.',
        subtext: 'It was completed in 1821 when the Army of the Three Guarantees entered Mexico City.',
      },
    },
  },
  {
    keywords: ['revolucion', 'revolution', '1910', 'madero', 'zapata', 'villa', 'porfirio'],
    mood: 'wise',
    answers: {
      es: {
        text: 'La Revolución Mexicana comenzó en 1910 con el plan de Francisco I. Madero contra la reelección de Porfirio Díaz.',
        subtext: 'Figuras como Emiliano Zapata y Francisco Villa marcaron el movimiento.',
      },
      en: {
        text: 'The Mexican Revolution began in 1910 with Francisco I. Madero\'s plan against the reelection of Porfirio Diaz.',
        subtext: 'Figures such as Emiliano Zapata and Francisco Villa shaped the movement.',
      },
    },
  },
  {
    keywords: ['prehispanico', 'prehispanic', 'azteca', 'aztec', 'mexica', 'maya', 'tenochtitlan', 'mesoamerica'],
    mood: 'wise',
    answers: {
      es: {
        text: 'Antes de la llegada española, en Mesoamérica florecieron culturas como la mexica, maya, zapoteca y tolteca.',
        subtext: 'Tenochtitlán, fundada en 1325, fue la capital mexica sobre el lago de Texcoco.',
      },
      en: {
        text: 'Before the Spanish arrival, cultures such as the Mexica, Maya, Zapotec and Toltec flourished in Mesoamerica.',
        subtext: 'Tenochtitlan, founded in 1325, was the Mexica capital on Lake Texcoco.',
      },
    },
  },
  {
    keywords: ['historia', 'history', 'colonia', 'colonial', 'epoca'],
    mood: 'wise',
    answers: {
      es: {
        text: 'México tiene una historia enorme: culturas prehispánicas como mexicas y mayas, la Colonia, la Independencia de 1810 y la Revolución de 1910.',
        subtext: '¿Quieres que te cuente sobre alguna etapa en particular?',
      },
      en: {
        text: 'Mexico has a huge history: pre-Hispanic cultures such as the Mexica and Maya, the colonial period, the 1810 Independence and the 1910 Revolution.',
        subtext: 'Would you like me to tell you about a specific period?',
      },
    },
  },
  {
    keywords: ['tradicion', 'tradiciones', 'tradition', 'traditions', 'costumbres', 'fiestas'],
    mood: 'happy',
    answers: {
      es: {
        text: 'México celebra tradiciones como el Día de Muertos, la Guadalupana, las posadas, el mariachi y los alebrijes.',
        subtext: 'Muchas mezclan raíces indígenas y católicas.',
      },
      en: {
        text: 'Mexico celebrates traditions such as the Day of the Dead, the Virgin of Guadalupe, las posadas, mariachi and alebrijes.',
        subtext: 'Many blend Indigenous and Catholic roots.',
      },
    },
  },
  {
    keywords: ['gastronomia', 'comida', 'cocina', 'platillo', 'food', 'cuisine', 'dish', 'tacos', 'tamales', 'pozole'],
    mood: 'happy',
    answers: {
      es: {
        text: 'La cocina mexicana es Patrimonio Inmaterial de la Humanidad. El maíz, el frijol y el chile son su base, junto con el cacao y el aguacate.',
        subtext: 'Prueba mole, pozole, tamales, tacos y chiles en nogada.',
      },
      en: {
        text: 'Mexican cuisine is Intangible Cultural Heritage. Corn, beans and chili are its base, along with cacao and avocado.',
        subtext: 'Try mole, pozole, tamales, tacos and chiles en nogada.',
      },
    },
  },
  {
    keywords: ['mole', 'mole poblano'],
    mood: 'happy',
    answers: {
      es: {
        text: 'El mole poblano combina chiles, especias, chocolate y más de 20 ingredientes. Es uno de los platillos más emblemáticos de México.',
        subtext: 'También existen moles verdes, rojos y de olla.',
      },
      en: {
        text: 'Mole poblano combines chilies, spices, chocolate and more than 20 ingredients. It is one of Mexico\'s most iconic dishes.',
        subtext: 'There are also green, red and pot moles.',
      },
    },
  },
  {
    keywords: ['arte', 'art', 'mural', 'muralismo', 'pintura', 'painting', 'talavera', 'alebrijes'],
    mood: 'happy',
    answers: {
      es: {
        text: 'El arte mexicano va del muralismo de Diego Rivera y David Alfaro Siqueiros a la talavera, el papel amate y los alebrijes.',
        subtext: 'Frida Kahlo es una de las artistas mexicanas más reconocidas del mundo.',
      },
      en: {
        text: 'Mexican art ranges from the muralism of Diego Rivera and David Alfaro Siqueiros to talavera, amate paper and alebrijes.',
        subtext: 'Frida Kahlo is one of the most recognized Mexican artists in the world.',
      },
    },
  },
  {
    keywords: ['frida', 'kahlo', 'diego rivera', 'siqueiros'],
    mood: 'wise',
    answers: {
      es: {
        text: 'Frida Kahlo (1907-1954) pintó autorretratos que mezclan dolor, identidad y simbolismo mexicano.',
        subtext: 'Su casa azul, en Coyoacán, es hoy un museo.',
      },
      en: {
        text: 'Frida Kahlo (1907-1954) painted self-portraits that blend pain, identity and Mexican symbolism.',
        subtext: 'Her blue house in Coyoacan is now a museum.',
      },
    },
  },
  {
    keywords: ['programacion', 'programming', 'codigo', 'code', 'javascript', 'python', 'algoritmo', 'algorithm', 'computadora', 'computer'],
    mood: 'curious',
    answers: {
      es: {
        text: 'La programación es el arte de dar instrucciones a una computadora. En Ludika hay contenido de lógica, algoritmos y código.',
        subtext: 'Practica con retos pequeños y verás cómo crece tu pensamiento computacional.',
      },
      en: {
        text: 'Programming is the art of giving instructions to a computer. Ludika has content on logic, algorithms and code.',
        subtext: 'Practice with small challenges and watch your computational thinking grow.',
      },
    },
  },
  {
    keywords: ['ingles', 'english', 'vocabulario', 'vocabulary', 'pronunciacion', 'pronunciation'],
    mood: 'encouraging',
    answers: {
      es: {
        text: 'En el área de Inglés puedes practicar vocabulario y comprensión. La constancia diaria vale más que estudiar horas de golpe.',
        subtext: 'También puedes cambiar toda la interfaz a inglés desde el engranaje.',
      },
      en: {
        text: 'In the English area you can practice vocabulary and comprehension. Daily consistency is worth more than studying for hours at once.',
        subtext: 'You can also switch the whole interface to English from the gear menu.',
      },
    },
  },
  {
    keywords: ['teologia', 'theology', 'religion', 'dios', 'god', 'guadalupe', 'catolico', 'catholic'],
    mood: 'wise',
    answers: {
      es: {
        text: 'La teología estudia las creencias y prácticas religiosas. En México conviven el catolicismo y muchas espiritualidades indígenas.',
        subtext: 'La Virgen de Guadalupe es un símbolo central de la religiosidad mexicana.',
      },
      en: {
        text: 'Theology studies religious beliefs and practices. In Mexico, Catholicism and many Indigenous spiritualities coexist.',
        subtext: 'The Virgin of Guadalupe is a central symbol of Mexican religiosity.',
      },
    },
  },
  {
    keywords: ['medicina', 'medicine', 'salud', 'health', 'herbolaria', 'plantas medicinales', 'medicinal plants', 'curandero'],
    mood: 'wise',
    answers: {
      es: {
        text: 'La medicina tradicional mexicana usa plantas como el epazote, la manzanilla y el maguey. Forma parte del patrimonio cultural.',
        subtext: 'Recuerda: la herbolaria complementa, no sustituye, la atención médica.',
      },
      en: {
        text: 'Traditional Mexican medicine uses plants such as epazote, chamomile and maguey. It is part of the cultural heritage.',
        subtext: 'Remember: herbal medicine complements, but does not replace, medical care.',
      },
    },
  },
  {
    keywords: ['nahuatl', 'lengua indigena', 'indigenous language', 'lengua'],
    mood: 'wise',
    answers: {
      es: {
        text: 'El náhuatl es una de las lenguas indígenas más habladas de México. Palabras como chocolate, aguacate y tomate vienen de ella.',
        subtext: 'Puedo enseñarte palabras como xōchitl (flor) o āxōlōtl (ajolote).',
      },
      en: {
        text: 'Nahuatl is one of the most widely spoken Indigenous languages in Mexico. Words such as chocolate, avocado and tomato come from it.',
        subtext: 'I can teach you words like xochitl (flower) or axolotl.',
      },
    },
  },
  {
    keywords: ['xocolatl', 'chocolate', 'cacao'],
    mood: 'happy',
    answers: {
      es: {
        text: '«Xocolatl» es la raíz náhuatl de chocolate: una bebida de cacao que los mexicas y mayas consideraban sagrada.',
        subtext: 'Las semillas de cacao incluso se usaban como moneda.',
      },
      en: {
        text: '"Xocolatl" is the Nahuatl root of chocolate: a cacao drink that the Mexica and Maya considered sacred.',
        subtext: 'Cacao beans were even used as currency.',
      },
    },
  },
  {
    keywords: ['unesco', 'patrimonio', 'heritage', 'world heritage'],
    mood: 'excited',
    answers: {
      es: {
        text: 'México tiene 35 sitios Patrimonio Mundial de la UNESCO y una gastronomía reconocida como Patrimonio Inmaterial.',
        subtext: '¿Quieres un dato curioso al azar?',
      },
      en: {
        text: 'Mexico has 35 UNESCO World Heritage sites and a cuisine recognized as Intangible Heritage.',
        subtext: 'Would you like a random fun fact?',
      },
    },
  },
  {
    keywords: ['chiste', 'joke', 'broma', 'funny'],
    mood: 'happy',
    answers: {
      es: {
        text: '¿Qué le dijo el maíz al chile? «Sin ti, mi vida no tiene sabor.»',
        subtext: '¿Quieres otro chiste o un dato curioso?',
      },
      en: {
        text: 'What did the corn say to the chili? "Without you, my life has no flavor."',
        subtext: 'Would you like another joke or a fun fact?',
      },
    },
  },
  {
    keywords: ['gracias', 'thanks', 'thank you'],
    mood: 'happy',
    answers: {
      es: {
        text: '¡Con gusto! Para eso estoy. ¿Quieres otro dato o te recomiendo una trivia?',
        subtext: 'También puedes preguntarme por historia, comida, arte o tradiciones.',
      },
      en: {
        text: 'You are welcome! That is what I am here for. Would you like another fact or a quiz recommendation?',
        subtext: 'You can also ask me about history, food, art or traditions.',
      },
    },
  },
  {
    keywords: ['adios', 'bye', 'hasta luego', 'goodbye', 'nos vemos', 'see you'],
    mood: 'encouraging',
    answers: {
      es: {
        text: '¡Hasta pronto! Sigue explorando la cultura de México. Aquí estaré cuando me necesites.',
        subtext: 'Cada pregunta te acerca un poco más a nuestras raíces.',
      },
      en: {
        text: 'See you soon! Keep exploring Mexican culture. I will be here when you need me.',
        subtext: 'Every question brings you a little closer to our roots.',
      },
    },
  },
];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function reply(
  language: Language,
  text: string,
  subtext: string | undefined,
  mood: QuetzalMood = 'wise',
): QuetzalChatReply {
  return { text, subtext, mood, suggestions: [...DEFAULT_SUGGESTIONS[language]] };
}

function randomFact(language: Language): QuetzalChatReply {
  const fact = pick(QUETZAL_FACTS[language]);
  return reply(language, fact.text, fact.subtext, fact.mood);
}

function randomWord(language: Language): QuetzalChatReply {
  const word = pick(QUETZAL_WORDS[language]);
  return reply(language, word.text, word.subtext, word.mood);
}

function findKnownWord(text: string, language: Language): QuetzalChatReply | null {
  for (const item of WORD_LOOKUP) {
    if (item.aliases.some((alias) => text.includes(alias))) {
      const word = QUETZAL_WORDS[language][item.index];
      if (word) return reply(language, word.text, word.subtext, word.mood);
    }
  }
  return null;
}

function scoreEntry(entry: KnowledgeEntry, text: string): number {
  let total = 0;
  const tokens = text.split(' ');
  for (const keyword of entry.keywords) {
    const key = normalize(keyword);
    if (!key) continue;
    if (key.includes(' ')) {
      if (text.includes(key)) total += 6 + key.length;
    } else if (tokens.includes(key)) {
      total += 4 + key.length;
    } else if (key.length >= 5 && text.includes(key)) {
      total += key.length;
    }
  }
  return total;
}

function tryMath(raw: string): string | null {
  const cleaned = raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '')
    .replace(/,/g, '.')
    .replace(/\b(cuanto es|cuanto vale|calcula|resuelve|what is|whats|calculate|solve)\b/g, ' ')
    .replace(/[¿?=]/g, ' ')
    .trim();

  if (!/^[\d+\-*/().\s]+$/.test(cleaned)) return null;
  if (!/[+\-*/]/.test(cleaned)) return null;

  const expression = cleaned.replace(/\s+/g, '');
  if (!expression || expression.length > 32) return null;

  try {
    // Only digits, parentheses and arithmetic operators reach this point.
    const result = Function(`"use strict"; return (${expression});`)();
    if (typeof result === 'number' && Number.isFinite(result)) {
      return String(Number(result.toFixed(6)));
    }
  } catch {
    // Invalid expressions fall through to the normal answer flow.
  }
  return null;
}

function mathReply(raw: string, language: Language): QuetzalChatReply | null {
  const result = tryMath(raw);
  if (!result) return null;
  return reply(
    language,
    language === 'es' ? `El resultado es ${result}.` : `The result is ${result}.`,
    language === 'es' ? '¿Quieres comprobar otra operación?' : 'Would you like to check another operation?',
    'excited',
  );
}

function timeOrDateReply(text: string, language: Language): QuetzalChatReply | null {
  const locale = language === 'es' ? 'es-MX' : 'en-US';
  const now = new Date();

  if (TIME_PATTERN.test(text)) {
    const time = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    const date = now.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' });
    return reply(
      language,
      language === 'es' ? `Son las ${time}` : `It is ${time}`,
      language === 'es' ? `Hoy es ${date}.` : `Today is ${date}.`,
      'curious',
    );
  }

  if (DATE_PATTERN.test(text)) {
    const date = now.toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return reply(
      language,
      language === 'es' ? `Hoy es ${date}.` : `Today is ${date}.`,
      language === 'es' ? '¿Quieres saber la hora o un dato de México?' : 'Would you like the time or a fact about Mexico?',
      'curious',
    );
  }

  return null;
}

function greetingReply(language: Language, userName?: string): QuetzalChatReply {
  const suffix = userName ? `, ${userName}` : '';
  return reply(
    language,
    language === 'es'
      ? `¡Hola${suffix}! Soy Quetzalcóatl, tu guía por la cultura de México. ¿Qué te gustaría descubrir hoy?`
      : `Hi${suffix}! I am Quetzalcoatl, your guide to Mexican culture. What would you like to discover today?`,
    language === 'es'
      ? 'Puedes preguntarme sobre historia, tradiciones, comida, arte o cómo usar Ludika.'
      : 'Ask me about history, traditions, food, art, or how to use Ludika.',
    'happy',
  );
}

function nameReply(raw: string, language: Language): QuetzalChatReply | null {
  const match = raw.match(/(?:me llamo|mi nombre es|my name is)\s+([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/i);
  if (!match) return null;
  const name = match[1];
  if (['a', 'an', 'the', 'not', 'muy'].includes(name.toLowerCase())) return null;
  return reply(
    language,
    language === 'es'
      ? `¡Mucho gusto, ${name}! Será un placer acompañarte a descubrir México.`
      : `Nice to meet you, ${name}! It will be a pleasure to help you discover Mexico.`,
    language === 'es'
      ? 'Pregúntame por un área cultural o pídeme un dato curioso.'
      : 'Ask me about a cultural area or request a fun fact.',
    'happy',
  );
}

function findBestEntry(text: string): KnowledgeEntry | null {
  let best: KnowledgeEntry | null = null;
  let bestScore = 0;
  for (const entry of KNOWLEDGE) {
    const score = scoreEntry(entry, text);
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best;
}

/**
 * Local, offline-friendly brain for the Quetzalcoatl companion.
 * It understands questions about Ludika and Mexican culture, and falls back
 * with suggestions when it does not know an answer.
 */
export function answerQuetzalQuestion(
  input: string,
  language: Language,
  context: QuetzalChatContext = {},
): QuetzalChatReply {
  const raw = input.trim();
  if (!raw) return greetingReply(language, context.userName);

  const text = normalize(raw);

  const math = mathReply(raw, language);
  if (math) return math;

  const dateTime = timeOrDateReply(text, language);
  if (dateTime) return dateTime;

  const named = nameReply(raw, language);
  if (named) return named;

  if (FACT_PATTERN.test(text)) return randomFact(language);

  const wantsRandomWord =
    /\b(palabra|vocabulario|word)\b/.test(text) &&
    !/\b(significa|significado|meaning|como se dice|how do you say|translate)\b/.test(text);
  if (wantsRandomWord) return randomWord(language);

  if (MEANING_PATTERN.test(text)) {
    const known = findKnownWord(text, language);
    if (known) return known;
  }

  const best = findBestEntry(text);
  if (best) {
    const answer = best.answers[language];
    return reply(language, answer.text, answer.subtext, best.mood);
  }

  if (GREETING_PATTERN.test(text)) return greetingReply(language, context.userName);

  return reply(
    language,
    language === 'es'
      ? 'Todavía no tengo una respuesta para eso, pero puedo ayudarte con datos de México, palabras náhuatl o el uso de Ludika.'
      : 'I do not have an answer for that yet, but I can help with facts about Mexico, Nahuatl words or how to use Ludika.',
    language === 'es'
      ? 'Prueba con: «¿Cómo juego?», «Dame un dato curioso» o «¿Qué es el Día de Muertos?».'
      : 'Try: "How do I play?", "Give me a fun fact" or "What is the Day of the Dead?".',
    'curious',
  );
}

export function getQuickQuestions(language: Language): string[] {
  return [...DEFAULT_SUGGESTIONS[language]];
}
