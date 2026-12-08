import type { Language } from './translations';

export type QuetzalMood = 'idle' | 'happy' | 'excited' | 'curious' | 'wise' | 'encouraging';

export interface QuetzalMessage {
  tag: string;
  text: string;
  subtext?: string;
  mood: QuetzalMood;
}

export const QUETZAL_FACTS: Record<Language, QuetzalMessage[]> = {
  es: [
    {
      tag: 'Dato de México',
      text: 'México es hogar de 35 sitios declarados Patrimonio Mundial por la UNESCO, ¡el primero de América!',
      subtext: 'Incluye Teotihuacán, Chichén Itzá, Guanajuato y Xochimilco.',
      mood: 'excited',
    },
    {
      tag: 'Dato de México',
      text: 'El chocolate nació en Mesoamérica: los mexicas y mayas lo bebían como "xocolatl", una bebida sagrada.',
      subtext: 'Las semillas de cacao incluso se usaban como moneda.',
      mood: 'happy',
    },
    {
      tag: 'Dato de México',
      text: 'La UNAM, fundada originalmente en 1551, es una de las universidades más antiguas del continente.',
      subtext: 'Su Campus Central es Patrimonio Cultural de la Humanidad.',
      mood: 'wise',
    },
    {
      tag: 'Dato de México',
      text: 'Cada otoño, millones de mariposas monarca viajan más de 4,000 km hasta los bosques de Michoacán y EdoMéx.',
      subtext: 'Su llegada coincide tradicionalmente con el Día de Muertos.',
      mood: 'curious',
    },
    {
      tag: 'Dato de México',
      text: 'En Chichén Itzá, cada equinoccio la luz solar dibuja el descenso de Kukulkán (Quetzalcóatl) sobre la pirámide.',
      subtext: '¡Es una maravilla de la astronomía maya!',
      mood: 'excited',
    },
    {
      tag: 'Dato de México',
      text: 'México posee 68 agrupaciones lingüísticas indígenas originarias además del español.',
      subtext: 'El náhuatl y el maya yucateco son las más habladas hoy.',
      mood: 'wise',
    },
    {
      tag: 'Dato de México',
      text: 'La gastronomía tradicional mexicana fue declarada Patrimonio Inmaterial de la Humanidad en 2010.',
      subtext: 'El maíz, el frijol y el chile forman la milpa sagrada.',
      mood: 'happy',
    },
  ],
  en: [
    {
      tag: 'Fact about Mexico',
      text: 'Mexico is home to 35 UNESCO World Heritage sites, the first country in the Americas to earn them!',
      subtext: 'They include Teotihuacan, Chichen Itza, Guanajuato and Xochimilco.',
      mood: 'excited',
    },
    {
      tag: 'Fact about Mexico',
      text: 'Chocolate was born in Mesoamerica: the Mexica and Maya drank it as "xocolatl", a sacred beverage.',
      subtext: 'Cacao beans were even used as currency.',
      mood: 'happy',
    },
    {
      tag: 'Fact about Mexico',
      text: 'UNAM, originally founded in 1551, is one of the oldest universities on the continent.',
      subtext: 'Its Central Campus is a Cultural Heritage of Humanity site.',
      mood: 'wise',
    },
    {
      tag: 'Fact about Mexico',
      text: 'Every autumn, millions of monarch butterflies travel over 4,000 km to the forests of Michoacán and the State of Mexico.',
      subtext: 'Their arrival traditionally coincides with the Day of the Dead.',
      mood: 'curious',
    },
    {
      tag: 'Fact about Mexico',
      text: 'At Chichen Itza, every equinox sunlight draws the descent of Kukulcan (Quetzalcoatl) on the pyramid.',
      subtext: 'It is a marvel of Mayan astronomy!',
      mood: 'excited',
    },
    {
      tag: 'Fact about Mexico',
      text: 'Mexico has 68 native Indigenous language groups in addition to Spanish.',
      subtext: 'Nahuatl and Yucatec Maya are the most widely spoken today.',
      mood: 'wise',
    },
    {
      tag: 'Fact about Mexico',
      text: 'Traditional Mexican cuisine was declared Intangible Cultural Heritage of Humanity in 2010.',
      subtext: 'Corn, beans and chili form the sacred milpa.',
      mood: 'happy',
    },
  ],
};

export const QUETZAL_WORDS: Record<Language, QuetzalMessage[]> = {
  es: [
    {
      tag: 'Palabra Náhuatl',
      text: 'Quetzalcōātl — "Serpiente Emplumada"',
      subtext: 'De quetzalli (pluma preciosa de quetzal) y cōātl (serpiente). Símbolo de sabiduría y viento.',
      mood: 'wise',
    },
    {
      tag: 'Palabra Náhuatl',
      text: 'Xōchitl (shó-chitl) — "Flor"',
      subtext: 'Da origen a nombres como Xochimilco ("en la sementera de flores") y cempasúchil ("veinte flores").',
      mood: 'happy',
    },
    {
      tag: 'Palabra Náhuatl',
      text: 'Pāpālōtl (pa-pá-lotl) — "Mariposa"',
      subtext: 'De aquí viene la palabra mexicana "papalote" para referirse a las cometas.',
      mood: 'curious',
    },
    {
      tag: 'Palabra Náhuatl',
      text: 'Mēxihco (me-shí-ko) — "En el ombligo de la luna"',
      subtext: 'De mētztli (luna), xīctli (ombligo) y -co (lugar). ¡El nombre de nuestra tierra!',
      mood: 'excited',
    },
    {
      tag: 'Palabra Náhuatl',
      text: 'Āxōlōtl (a-shó-lotl) — "Ajolote"',
      subtext: 'Anfibio endémico de los canales de Xochimilco, capaz de regenerar sus tejidos.',
      mood: 'happy',
    },
    {
      tag: 'Palabra Náhuatl',
      text: 'Tlazohcamati (tla-soh-ka-má-ti) — "Gracias"',
      subtext: 'Una hermosa expresión para agradecer con el corazón en lengua náhuatl.',
      mood: 'encouraging',
    },
  ],
  en: [
    {
      tag: 'Nahuatl word',
      text: 'Quetzalcōātl — "Feathered Serpent"',
      subtext: 'From quetzalli (precious quetzal feather) and cōātl (serpent). A symbol of wisdom and wind.',
      mood: 'wise',
    },
    {
      tag: 'Nahuatl word',
      text: 'Xōchitl (shoh-cheetl) — "Flower"',
      subtext: 'It gives rise to names such as Xochimilco ("in the flower field") and cempasúchil ("twenty flowers").',
      mood: 'happy',
    },
    {
      tag: 'Nahuatl word',
      text: 'Pāpālōtl (pah-pah-lotl) — "Butterfly"',
      subtext: 'This is where the Mexican word "papalote" for kites comes from.',
      mood: 'curious',
    },
    {
      tag: 'Nahuatl word',
      text: 'Mēxihco (meh-shee-koh) — "At the navel of the moon"',
      subtext: 'From mētztli (moon), xīctli (navel) and -co (place). The name of our land!',
      mood: 'excited',
    },
    {
      tag: 'Nahuatl word',
      text: 'Āxōlōtl (ah-shoh-lotl) — "Axolotl"',
      subtext: 'An amphibian endemic to the canals of Xochimilco, able to regenerate its tissues.',
      mood: 'happy',
    },
    {
      tag: 'Nahuatl word',
      text: 'Tlazohcamati (tlah-soh-kah-mah-tee) — "Thank you"',
      subtext: 'A beautiful expression for giving thanks from the heart in the Nahuatl language.',
      mood: 'encouraging',
    },
  ],
};

export const QUETZAL_HERO_INTRO: Record<Language, QuetzalMessage> = {
  es: {
    tag: '¡Toca a Quetzalcóatl!',
    text: '¡Hola! Soy Quetzalcóatl, tu guía por México. Haz clic en mí para descubrir un dato o palabra náhuatl.',
    subtext: 'Explora nuestras raíces, sabores y tradiciones.',
    mood: 'happy',
  },
  en: {
    tag: 'Tap Quetzalcoatl!',
    text: 'Hi! I am Quetzalcoatl, your guide through Mexico. Click me to discover a fact or a Nahuatl word.',
    subtext: 'Explore our roots, flavors and traditions.',
    mood: 'happy',
  },
};

export const QUETZAL_TAB_GREETINGS: Record<Language, Record<string, QuetzalMessage>> = {
  es: {
    home: {
      tag: 'Guía de México',
      text: '¡Bienvenido a Ludika! Elige un área cultural o pregúntame un dato curioso de México.',
      mood: 'happy',
    },
    lessons: {
      tag: 'Sabiduría',
      text: 'Cada lección es un viaje por nuestra historia y tradiciones. ¡Lee y suma +5 puntos!',
      mood: 'wise',
    },
    quizzes: {
      tag: '¡A probar tu saber!',
      text: 'Escoge un cuestionario y demuestra cuánto conoces de México.',
      mood: 'excited',
    },
    'quiz-play': {
      tag: '¡Tú puedes!',
      text: 'Lee con calma cada pregunta. Si tienes dudas, ¡confía en lo que aprendiste!',
      mood: 'encouraging',
    },
    progress: {
      tag: 'Tus logros',
      text: 'Cada insignia refleja tu amor por la cultura mexicana. ¡Sigue aumentando tu racha!',
      mood: 'happy',
    },
  },
  en: {
    home: {
      tag: 'Guide to Mexico',
      text: 'Welcome to Ludika! Choose a cultural area or ask me for a fun fact about Mexico.',
      mood: 'happy',
    },
    lessons: {
      tag: 'Wisdom',
      text: 'Every lesson is a journey through our history and traditions. Read and earn +5 points!',
      mood: 'wise',
    },
    quizzes: {
      tag: 'Test your knowledge!',
      text: 'Pick a quiz and show how much you know about Mexico.',
      mood: 'excited',
    },
    'quiz-play': {
      tag: 'You can do it!',
      text: 'Read each question carefully. If in doubt, trust what you have learned!',
      mood: 'encouraging',
    },
    progress: {
      tag: 'Your achievements',
      text: 'Every badge reflects your love for Mexican culture. Keep growing your streak!',
      mood: 'happy',
    },
  },
};
