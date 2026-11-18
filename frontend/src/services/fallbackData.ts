import { Category, Lesson, Quiz } from '../types';

export const FALLBACK_CATEGORIES: Category[] = [
  {
    id: 'cat-historia',
    name: 'Historia de México',
    area: 'historia',
    description: 'Desde Mesoamérica, la Independencia de 1810 y la Revolución hasta la época moderna.',
    _count: { lessons: 4, activities: 0, quizzes: 2 },
  },
  {
    id: 'cat-tradiciones',
    name: 'Tradiciones Mexicanas',
    area: 'tradiciones',
    description: 'Día de Muertos, Guelaguetza, fiestas patronales y la rica herencia inmaterial de los pueblos.',
    _count: { lessons: 2, activities: 0, quizzes: 1 },
  },
  {
    id: 'cat-gastronomia',
    name: 'Gastronomía Mexicana',
    area: 'gastronomia',
    description: 'Patrimonio de la Humanidad: nixtamalización, moles regionales, cacao y saberes culinarios.',
    _count: { lessons: 3, activities: 0, quizzes: 1 },
  },
  {
    id: 'cat-arte',
    name: 'Arte Mexicano',
    area: 'arte',
    description: 'Muralismo, alebrijes, cerámica de Talavera, literatura, mariachi y artes visuales.',
    _count: { lessons: 2, activities: 0, quizzes: 1 },
  },
  {
    id: 'cat-programacion',
    name: 'Programación y Software',
    area: 'programacion',
    description: 'Exclusivo Admin: Algoritmos, complejidad Big-O, principios SOLID y arquitectura web.',
    isAdminOnly: true,
    _count: { lessons: 1, activities: 0, quizzes: 1 },
  },
  {
    id: 'cat-ingles',
    name: 'Inglés Avanzado',
    area: 'ingles',
    description: 'Exclusivo Admin: Gramática avanzada C1/C2, subjuntivo, condicionales invertidas y modismos.',
    isAdminOnly: true,
    _count: { lessons: 1, activities: 0, quizzes: 1 },
  },
  {
    id: 'cat-teologia',
    name: 'Teología e Historia Religiosa',
    area: 'teologia',
    description: 'Exclusivo Admin: Lenguas bíblicas, primeros concilios ecuménicos y teología escolástica.',
    isAdminOnly: true,
    _count: { lessons: 1, activities: 0, quizzes: 1 },
  },
  {
    id: 'cat-medicina',
    name: 'Medicina y Ciencias Clínicas',
    area: 'medicina',
    description: 'Exclusivo Admin: Fisiología, farmacología clínica, neuroanatomía y equilibrio ácido-base.',
    isAdminOnly: true,
    _count: { lessons: 1, activities: 0, quizzes: 1 },
  },
];

export const FALLBACK_LESSONS: Lesson[] = [
  // HISTORIA
  {
    id: 'lesson-hist-01',
    title: 'La Independencia de México (1810-1821)',
    summary: 'Del Grito de Dolores a la entrada triunfal del Ejército Trigarante.',
    content: `### Antecedentes y Comienzo
En la madrugada del 16 de septiembre de 1810, el cura Miguel Hidalgo y Costilla hizo repicar las campanas de la parroquia de Dolores (Guanajuato) llamando a la rebelión popular contra el dominio virreinal español.

### Fases del Movimiento
1. Iniciación (1810-1811): Encabezada por Miguel Hidalgo e Ignacio Allende. Tras las batallas del Monte de las Cruces y el Puente de Calderón, los caudillos fueron capturados y fusilados en Chihuahua.
2. Organización (1811-1815): Liderada por José María Morelos y Pavón, quien proclamó los Sentimientos de la Nación y organizó el Congreso de Chilpancingo.
3. Resistencia (1815-1820): Guerra de guerrillas sostenida por Vicente Guerrero y Guadalupe Victoria en el sur del país.
4. Consumación (1821): El pacto entre Vicente Guerrero y Agustín de Iturbide (Abrazo de Acatempan) derivó en el Plan de Iguala. El 27 de septiembre de 1821, el Ejército Trigarante entró triunfalmente a la Ciudad de México.`,
    area: 'historia',
    difficulty: 'basico',
    isPublished: true,
    orderIndex: 1,
    categoryId: 'cat-historia',
  },
  {
    id: 'lesson-hist-02',
    title: 'Las Grandes Civilizaciones Mesoamericanas',
    summary: 'Olmecas, Teotihuacanos, Mayas y Mexicas: arquitectura, calendario y cosmovisión.',
    content: `### La Cultura Madre: Los Olmecas
Desarrollada en la región costera del Golfo de México (sur de Veracruz y Tabasco) entre el 1500 a.C. y el 400 a.C., la cultura Olmeca introdujo las cabezas colosales de basalto, los sistemas iniciales de escritura y el juego de pelota ritual.

### Teotihuacán: La Ciudad de los Dioses
Situada en el Altiplano Central, Teotihuacán fue una de las mayores urbes del mundo antiguo. Destacan la Pirámide del Sol, la Pirámide de la Luna y la Calzada de los Muertos, ejes de una sociedad multiétnica y comercial.

### Los Mayas y los Mexicas
- Los Mayas: Desarrollaron el calendario más preciso de la antigüedad, el concepto matemático del cero y admirables ciudades-estado como Palenque, Calakmul, Chichén Itzá y Tikal.
- Los Mexicas (Aztecas): Fundaron en 1325 México-Tenochtitlan sobre el lago de Texcoco, convirtiéndose en el imperio militar dominante hasta la llegada de Hernán Cortés en 1519.`,
    area: 'historia',
    difficulty: 'intermedio',
    isPublished: true,
    orderIndex: 2,
    categoryId: 'cat-historia',
  },
  {
    id: 'lesson-hist-03',
    title: 'La Revolución Mexicana de 1910',
    summary: 'La caída de Porfirio Díaz, las demandas agraristas y la Constitución de 1917.',
    content: `### El Llamado a las Armas
Bajo el lema "Sufragio efectivo, no reelección", Francisco I. Madero convocó en el Plan de San Luis a iniciar el levantamiento armado el 20 de noviembre de 1910 para poner fin a más de 30 años de dictadura porfirista.

### Corrientes Revolucionarias
- Emiliano Zapata: Caudillo del sur que abanderó el agrarismo campesino con el Plan de Ayala ("La tierra es de quien la trabaja").
- Francisco Villa: Comandante de la legendaria División del Norte en Chihuahua y Durango.
- Venustiano Carranza: Líder constitucionalista que convocó al Congreso de Querétaro.

### Consecuencia Histórica
La Revolución culminó institucionalmente con la promulgación de la Constitución Política de 1917, pionera mundial en plasmar garantías sociales (educación pública art. 3°, propiedad comunal de tierras art. 27° y derechos laborales art. 123°).`,
    area: 'historia',
    difficulty: 'intermedio',
    isPublished: true,
    orderIndex: 3,
    categoryId: 'cat-historia',
  },

  // TRADICIONES
  {
    id: 'lesson-trad-01',
    title: 'El Día de Muertos: Memoria y Ritual Ancestral',
    summary: 'Significado de los altares de ofrenda, cempasúchil, copal y cosmovisión.',
    content: `### Un Encuentro entre Dos Mundos
Celebrado anualmente el 1 y 2 de noviembre, el Día de Muertos combina raíces prehispánicas (la conmemoración a Mictecacíhuatl) con las festividades católicas de Todos los Santos y Fieles Difuntos. En 2008 fue inscrito como Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO.

### Elementos Fundamentales de la Ofrenda
- Flor de Cempasúchil: Su color anaranjado encendido y aroma guían a las almas desde el inframundo hasta su antiguo hogar.
- Sal y Agua: La sal purifica el alma en su viaje y el agua calma la sed del difunto.
- Copal e Incienso: Limpia el espacio de malos espíritus para permitir la visita sagrada.
- Pan de Muerto: Con su forma circular que representa el ciclo de la vida y relieves que simulan huesitos.
- Fotografía y Platillos Favoritos: Para recordar y agasajar a los seres queridos ausentes.`,
    area: 'tradiciones',
    difficulty: 'basico',
    isPublished: true,
    orderIndex: 1,
    categoryId: 'cat-tradiciones',
  },
  {
    id: 'lesson-trad-02',
    title: 'La Guelaguetza y los Lunes del Cerro',
    summary: 'La gran fiesta de hermandad y compartencia de las 8 regiones de Oaxaca.',
    content: `### Significado Zapoteco
La palabra Guelaguetza proviene del vocablo zapoteco guendalezaa, que significa "ofrenda, presente o cumplimiento"; encarna la práctica comunitaria de ayudarse mutuamente en momentos importantes.

### La Celebración en el Cerro del Fortín
Se lleva a cabo durante los dos lunes siguientes al 16 de julio. Las delegaciones de las 8 regiones de Oaxaca (Cañada, Costa, Istmo, Mixteca, Papaloapan, Sierra Sur, Sierra Norte y Valles Centrales) presentan:
- La Danza de la Pluma (conquista y cosmovisión indígena).
- El Baile Flor de Piña (representativo del Papaloapan y Tuxtepec).
- Los sones y chilenas de la Costa y los alegres sones istmeños acompañados de la Sandunga.`,
    area: 'tradiciones',
    difficulty: 'intermedio',
    isPublished: true,
    orderIndex: 2,
    categoryId: 'cat-tradiciones',
  },

  // GASTRONOMÍA
  {
    id: 'lesson-gastro-01',
    title: 'La Nixtamalización: La Ciencia Milenaria del Maíz',
    summary: 'El proceso alcalino con cal que transformó la nutrición mesoamericana.',
    content: `### El Milagro Alimentario Mesoamericano
La nixtamalización (del náhuatl nextli, ceniza, y tamalli, masa de maíz) consiste en cocinar los granos secos de maíz en agua con hidróxido de calcio (cal viva) y dejarlos reposar.

### Beneficios Nutricionales y Tecnológicos
1. Desprende el hollejo (pericarpio): Facilita que el grano se pueda moler finamente para formar masa elástica.
2. Libera la niacina (Vitamina B3): En el grano crudo la niacina está ligada e inaccesible; la cal la bio-disponibiliza, previniendo enfermedades como la pelagra.
3. Aporte de calcio: Multiplica por más de 20 el contenido de calcio absorbible en la tortilla y derivados.
4. Base de la cocina nacional: Sin la nixtamalización no existirían la tortilla, los tlacoyos, sopes, huaraches, totopos ni tamales.`,
    area: 'gastronomia',
    difficulty: 'basico',
    isPublished: true,
    orderIndex: 1,
    categoryId: 'cat-gastronomia',
  },
  {
    id: 'lesson-gastro-02',
    title: 'El Mole y los Chiles en Nogada: Joyas Culinarias',
    summary: 'El mestizaje perfecto entre ingredientes prehispánicos y técnicas novohispanas.',
    content: `### El Mole: Sinfonía de Sabores
Con más de 50 variedades documentadas, el mole es el clímax del sincretismo mexicano. El Mole Poblano y los 7 Moles de Oaxaca (negro, rojo, coloradito, amarillo, verde, chichilo y manchamanteles) combinan chiles secos (ancho, pasilla, mulato), semillas tostadas, chocolate amargo, plátano macho y especias finas.

### Chiles en Nogada: El Orgullo Tricolor
Creados tradicionalmente en 1821 por las monjas agustinas del Convento de Santa Mónica en Puebla para celebrar el cumpleaños de Agustín de Iturbide y los Tratados de Córdoba.
- Verde: Chile poblano relleno de carne picada con frutos de temporada (manzana panochera, pera lechera, durazno criollo).
- Blanco: Salsa de nuez de Castilla fresca (nogada) y queso de cabra.
- Rojo: Granos de granada fresca y hojas de perejil, simulando los tres colores de la bandera trigarante.`,
    area: 'gastronomia',
    difficulty: 'intermedio',
    isPublished: true,
    orderIndex: 2,
    categoryId: 'cat-gastronomia',
  },

  // ARTE
  {
    id: 'lesson-arte-01',
    title: 'El Muralismo Mexicano: Arte para el Pueblo',
    summary: 'Rivera, Orozco y Siqueiros convirtieron los muros públicos en lecciones de identidad.',
    content: `### El Movimiento Plástico Posrevolucionario
Tras la Revolución Mexicana, el Ministro de Educación José Vasconcelos comisionó a jóvenes artistas para que plasmaran en los muros de edificios públicos la historia, luchas y dignidad de los pueblos originarios y obreros.

### "Los Tres Grandes"
1. Diego Rivera: Maestro del detalle narrativo y la epopeya histórica. Sus murales en el Palacio Nacional y la Secretaría de Educación Pública retratan la evolución social de México.
2. José Clemente Orozco: Con un estilo expresionista, dramático y desgarrador. Su obra cumbre, El Hombre en Llamas, corona la cúpula del Hospicio Cabañas en Guadalajara.
3. David Alfaro Siqueiros: Pionero técnico y revolucionario político radical. Empleó perspectivas aceleradas, pistolas de aire y resinas sintéticas (Polyforum Cultural Siqueiros).`,
    area: 'arte',
    difficulty: 'intermedio',
    isPublished: true,
    orderIndex: 1,
    categoryId: 'cat-arte',
  },
  {
    id: 'lesson-arte-02',
    title: 'Alebrijes y Talavera: Maestría Artesanal Mexicana',
    summary: 'La fantasía onírica de la cartonería y la cerámica virreinal con denominación de origen.',
    content: `### Los Alebrijes: Delirio y Cartonería
Nacieron en la década de 1930 en la Ciudad de México creados por el cartonero Pedro Linares López. Durante una grave enfermedad con fiebre alta, soñó con un bosque donde animales fantásticos (un burro con alas de mariposa, un gallo con cuernos de toro) gritaban al unísono: "¡Alebrijes, alebrijes!". En Oaxaca, los artesanos de San Martín Tilcajete y Arrazola adaptaron la idea tallando figuras similares en madera de copal.

### La Cerámica de Talavera
Traída de España a la ciudad de Puebla en el siglo XVI, la Talavera poblana cuenta con Denominación de Origen. Requiere arcillas locales de la región, un vidriado estannífero elaborado con estaño y plomo, y decorado artesanal a mano únicamente con pigmentos minerales tradicionales: azul cobalto, amarillo, verde, naranja y negro.`,
    area: 'arte',
    difficulty: 'basico',
    isPublished: true,
    orderIndex: 2,
    categoryId: 'cat-arte',
  },
  // ADMIN ONLY
  {
    id: 'lesson-admin-prog-01',
    title: 'Arquitectura de Software, Algoritmos y Código Limpio',
    summary: 'Módulo Exclusivo Admin: Principios SOLID, complejidad algorítmica y patrones de diseño.',
    content: `### Principios SOLID en Desarrollo Moderno
1. Single Responsibility (SRP): Una clase o módulo debe tener un único motivo de cambio.
2. Open/Closed (OCP): Abierto a extensión, cerrado a modificación.
3. Liskov Substitution (LSP): Las subclases deben poder sustituir a sus clases base sin romper el programa.
4. Interface Segregation (ISP): Diseñar interfaces pequeñas y especializadas.
5. Dependency Inversion (DIP): Invertir las dependencias hacia abstracciones, no implementaciones concretas.

### Análisis Asintótico y Notación Big-O
- O(1): Tiempo constante (lookup en HashMap / Diccionario).
- O(log n): Búsqueda binaria sobre arreglos ordenados.
- O(n): Recorrido lineal.
- O(n log n): Algoritmos de ordenamiento como Mergesort o Quicksort promedio.`,
    area: 'programacion',
    difficulty: 'avanzado',
    isPublished: true,
    isAdminOnly: true,
    orderIndex: 1,
    categoryId: 'cat-programacion',
  },
  {
    id: 'lesson-admin-ing-01',
    title: 'Advanced English Grammar & High-Level Idioms',
    summary: 'Módulo Exclusivo Admin: Inverted conditionals, the subjunctive mood, and leadership idioms.',
    content: `### Advanced Grammatical Structures
1. Inverted Conditionals:
   - "Should you have any inquiries, feel free to reach out." (Formal variant of "If you should have").
   - "Had we anticipated this risk, the outcome would have differed."

2. The Subjunctive Mood:
   - Used for demands, recommendations, and formal motions: "The board requested that he submit the revised report."

### High-Frequency Business Idioms
- "To hit the ground running": To begin an endeavor with maximum effectiveness.
- "To bite the bullet": To face a daunting challenge with courage.`,
    area: 'ingles',
    difficulty: 'avanzado',
    isPublished: true,
    isAdminOnly: true,
    orderIndex: 1,
    categoryId: 'cat-ingles',
  },
  {
    id: 'lesson-admin-teol-01',
    title: 'Historia Bíblica, Concilios y Teología Sistemática',
    summary: 'Módulo Exclusivo Admin: Manuscritos originales, lenguas bíblicas y debates escolásticos.',
    content: `### Lenguas Bíblicas Originales
- Antiguo Testamento: Hebreo bíblico clásico con pasajes en arameo (Daniel y Esdras).
- Nuevo Testamento: Griego koiné helenístico.

### Primeros Concilios Ecuménicos
1. Nicea I (325 d.C.): Afirmó la consustancialidad (homoousios) del Hijo con el Padre contra el arrianismo.
2. Calcedonia (451 d.C.): Formuló la doctrina de la unión hipostática (plena divinidad y plena humanidad sin mezcla).

### Escolástica Medieval
Santo Tomás de Aquino integró la filosofía aristotélica con la doctrina cristiana en la célebre Summa Theologiae.`,
    area: 'teologia',
    difficulty: 'avanzado',
    isPublished: true,
    isAdminOnly: true,
    orderIndex: 1,
    categoryId: 'cat-teologia',
  },
  {
    id: 'lesson-admin-med-01',
    title: 'Fisiología Cardiovascular, Farmacología y Neuroanatomía',
    summary: 'Módulo Exclusivo Admin: Conducción cardíaca, farmacocinética, pares craneales y equilibrio ácido-base.',
    content: `### Fisiología Cardíaca y Automatismo
El nodo sinoauricular (nodo SA) actúa como el marcapasos primario del corazón gracias a su rápida despolarización espontánea diastólica mediante los canales de corriente "funny" (If).

### Principios de Farmacocinética Clínica
- Vida Media de Eliminación (t1/2): Tiempo que toma reducir al 50% la concentración plasmática.
- Volumen de Distribución (Vd): Grado de dispersión del fármaco en los compartimentos orgánicos.
- Estado Estacionario (Steady State): Se alcanza habitualmente tras 4 a 5 vidas medias de dosificación constante.

### Neuroanatomía y Regulación Parasimpática
El nervio vago (X par craneal) rige la principal inervación parasimpática de las vísceras torácicas (disminución de la frecuencia cardíaca, broncoconstricción) y de la mayor parte del tracto digestivo.

### Regulación del Equilibrio Ácido-Base
El tampón bicarbonato/ácido carbónico y la regulación respiratoria (pCO2) junto con la renal (HCO3-) preservan el pH arterial dentro del rango fisiológico normal de 7.35 a 7.45.`,
    area: 'medicina',
    difficulty: 'avanzado',
    isPublished: true,
    isAdminOnly: true,
    orderIndex: 1,
    categoryId: 'cat-medicina',
  },
];

export const FALLBACK_QUIZZES: Quiz[] = [
  {
    id: 'quiz-hist-01',
    title: 'Trivia: Ruta de la Independencia de México',
    description: 'Pon a prueba tus conocimientos sobre los sucesos y personajes clave de 1810 a 1821.',
    area: 'historia',
    difficulty: 'basico',
    timeLimit: 10,
    passingScore: 60,
    isPublished: true,
    categoryId: 'cat-historia',
    questions: [
      {
        id: 'qh1-1',
        text: '¿En qué fecha y lugar inició el cura Miguel Hidalgo el movimiento independentista?',
        explanation: 'El 16 de septiembre de 1810 en Dolores, Guanajuato, convocando al pueblo con las campanas parroquiales.',
        orderIndex: 1,
        points: 10,
        options: [
          { id: 'qh1-1-a', text: '16 de septiembre de 1810 en Dolores, Guanajuato', isCorrect: true },
          { id: 'qh1-1-b', text: '20 de noviembre de 1910 en San Luis Potosí', isCorrect: false },
          { id: 'qh1-1-c', text: '5 de mayo de 1862 en Puebla', isCorrect: false },
          { id: 'qh1-1-d', text: '27 de septiembre de 1821 en la Ciudad de México', isCorrect: false },
        ],
      },
      {
        id: 'qh1-2',
        text: '¿Quién escribió el célebre documento ideológico "Sentimientos de la Nación"?',
        explanation: 'José María Morelos y Pavón lo presentó en 1813 ante el Congreso de Chilpancingo.',
        orderIndex: 2,
        points: 10,
        options: [
          { id: 'qh1-2-a', text: 'José María Morelos y Pavón', isCorrect: true },
          { id: 'qh1-2-b', text: 'Agustín de Iturbide', isCorrect: false },
          { id: 'qh1-2-c', text: 'Benito Juárez', isCorrect: false },
          { id: 'qh1-2-d', text: 'Ignacio Allende', isCorrect: false },
        ],
      },
      {
        id: 'qh1-3',
        text: '¿Qué acontecimiento militar selló la consumación de la Independencia en 1821?',
        explanation: 'La entrada del Ejército Trigarante a la Ciudad de México el 27 de septiembre de 1821.',
        orderIndex: 3,
        points: 10,
        options: [
          { id: 'qh1-3-a', text: 'La entrada triunfal del Ejército Trigarante a la capital', isCorrect: true },
          { id: 'qh1-3-b', text: 'La batalla del Castillo de Chapultepec', isCorrect: false },
          { id: 'qh1-3-c', text: 'La promulgación de la Constitución de Apatzingán', isCorrect: false },
          { id: 'qh1-3-d', text: 'El fusilamiento de Maximiliano de Habsburgo', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-trad-01',
    title: 'Trivia: Día de Muertos y Ofrendas Tradicionales',
    description: 'Símbolos, flores, aromas y el significado del retorno anual de nuestros antepasados.',
    area: 'tradiciones',
    difficulty: 'basico',
    timeLimit: 10,
    passingScore: 60,
    isPublished: true,
    categoryId: 'cat-tradiciones',
    questions: [
      {
        id: 'qt1-1',
        text: '¿Qué papel cumple la flor de cempasúchil en la tradición de las ofrendas?',
        explanation: 'Su color vibrante y fragancia marcan el sendero que guía a las almas hasta su altar.',
        orderIndex: 1,
        points: 10,
        options: [
          { id: 'qt1-1-a', text: 'Guiar a los espíritus con su color y aroma', isCorrect: true },
          { id: 'qt1-1-b', text: 'Espantar a los malos espíritus', isCorrect: false },
          { id: 'qt1-1-c', text: 'Servir exclusivamente como adorno estético', isCorrect: false },
          { id: 'qt1-1-d', text: 'Representar la riqueza material', isCorrect: false },
        ],
      },
      {
        id: 'qt1-2',
        text: '¿De qué estado de la República es originaria la máxima fiesta de la Guelaguetza?',
        explanation: 'Oaxaca, celebrada cada mes de julio en los Lunes del Cerro.',
        orderIndex: 2,
        points: 10,
        options: [
          { id: 'qt1-2-a', text: 'Oaxaca', isCorrect: true },
          { id: 'qt1-2-b', text: 'Yucatán', isCorrect: false },
          { id: 'qt1-2-c', text: 'Michoacán', isCorrect: false },
          { id: 'qt1-2-d', text: 'Jalisco', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-gastro-01',
    title: 'Trivia: Sabores y Herencia de la Cocina Mexicana',
    description: 'Patrimonio de la Humanidad, ingredientes ancestrales y secretos de la nixtamalización.',
    area: 'gastronomia',
    difficulty: 'basico',
    timeLimit: 10,
    passingScore: 60,
    isPublished: true,
    categoryId: 'cat-gastronomia',
    questions: [
      {
        id: 'qg1-1',
        text: '¿En qué año fue reconocida la Gastronomía Tradicional Mexicana como Patrimonio Cultural Inmaterial por la UNESCO?',
        explanation: 'En noviembre de 2010 en Nairobi, Kenia, destacando el paradigma de Michoacán.',
        orderIndex: 1,
        points: 10,
        options: [
          { id: 'qg1-1-a', text: '2010', isCorrect: true },
          { id: 'qg1-1-b', text: '2000', isCorrect: false },
          { id: 'qg1-1-c', text: '2015', isCorrect: false },
          { id: 'qg1-1-d', text: '1995', isCorrect: false },
        ],
      },
      {
        id: 'qg1-2',
        text: '¿Qué ingrediente alcalino se añade al agua durante la nixtamalización del maíz?',
        explanation: 'Hidróxido de calcio (cal viva apagada o ceniza de leña), que ablanda el grano y libera la niacina.',
        orderIndex: 2,
        points: 10,
        options: [
          { id: 'qg1-2-a', text: 'Cal viva / hidróxido de calcio', isCorrect: true },
          { id: 'qg1-2-b', text: 'Bicarbonato de sodio', isCorrect: false },
          { id: 'qg1-2-c', text: 'Sal de mar molida', isCorrect: false },
          { id: 'qg1-2-d', text: 'Vinagre de caña', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-arte-01',
    title: 'Trivia: Grandes Maestros del Muralismo y Arte Popular',
    description: 'Diego Rivera, Siqueiros, Orozco, alebrijes y la cerámica poblana.',
    area: 'arte',
    difficulty: 'intermedio',
    timeLimit: 10,
    passingScore: 70,
    isPublished: true,
    categoryId: 'cat-arte',
    questions: [
      {
        id: 'qa1-1',
        text: '¿Quiénes integran la célebre tríada conocida como "Los Tres Grandes" del muralismo mexicano?',
        explanation: 'Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros.',
        orderIndex: 1,
        points: 10,
        options: [
          { id: 'qa1-1-a', text: 'Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros', isCorrect: true },
          { id: 'qa1-1-b', text: 'Rufino Tamayo, Frida Kahlo y Saturnino Herrán', isCorrect: false },
          { id: 'qa1-1-c', text: 'Dr. Atl, José María Velasco y Joaquín Clausell', isCorrect: false },
          { id: 'qa1-1-d', text: 'José Luis Cuevas, Manuel Felguérez y Vicente Rojo', isCorrect: false },
        ],
      },
      {
        id: 'qa1-2',
        text: '¿Quién fue el artesano cartonero que soñó y bautizó por primera vez a los "Alebrijes"?',
        explanation: 'Pedro Linares López en la Ciudad de México hacia finales de la década de 1930.',
        orderIndex: 2,
        points: 10,
        options: [
          { id: 'qa1-2-a', text: 'Pedro Linares López', isCorrect: true },
          { id: 'qa1-2-b', text: 'Manuel Jiménez Ramírez', isCorrect: false },
          { id: 'qa1-2-c', text: 'Hermenegildo Bustos', isCorrect: false },
          { id: 'qa1-2-d', text: 'Francisco Toledo', isCorrect: false },
        ],
      },
    ],
  },
  // ADMIN ONLY QUIZZES
  {
    id: 'quiz-admin-prog-01',
    title: 'Trivia Exclusiva Admin: Fundamentos de Programación y Software',
    description: 'Exclusivo Administradores: Algoritmos, complejidad Big-O, principios SOLID y bases de datos.',
    area: 'programacion',
    difficulty: 'avanzado',
    timeLimit: 12,
    passingScore: 75,
    isPublished: true,
    isAdminOnly: true,
    categoryId: 'cat-programacion',
    questions: [
      {
        id: 'qprog-1',
        text: '¿Cuál es la complejidad temporal en el peor caso de una búsqueda binaria sobre un array ordenado?',
        explanation: 'La búsqueda binaria divide el espacio a la mitad en cada iteración, resultando en O(log n).',
        orderIndex: 1,
        points: 15,
        options: [
          { id: 'qp1-a', text: 'O(log n)', isCorrect: true },
          { id: 'qp1-b', text: 'O(n)', isCorrect: false },
          { id: 'qp1-c', text: 'O(n log n)', isCorrect: false },
          { id: 'qp1-d', text: 'O(1)', isCorrect: false },
        ],
      },
      {
        id: 'qprog-2',
        text: '¿Qué principio de SOLID dicta que las clases deben estar abiertas para extensión pero cerradas para modificación?',
        explanation: 'Open/Closed Principle (OCP) permite agregar nueva funcionalidad sin alterar el código existente.',
        orderIndex: 2,
        points: 15,
        options: [
          { id: 'qp2-a', text: 'Principio Open/Closed (OCP)', isCorrect: true },
          { id: 'qp2-b', text: 'Principio de Responsabilidad Única (SRP)', isCorrect: false },
          { id: 'qp2-c', text: 'Segregación de Interfaces (ISP)', isCorrect: false },
          { id: 'qp2-d', text: 'Inversión de Dependencias (DIP)', isCorrect: false },
        ],
      },
      {
        id: 'qprog-3',
        text: 'En bases de datos relacionales, ¿qué propiedad de ACID garantiza el principio de "todo o nada" en una transacción?',
        explanation: 'La Atomicidad asegura que todas las operaciones de la transacción se apliquen o ninguna lo haga.',
        orderIndex: 3,
        points: 15,
        options: [
          { id: 'qp3-a', text: 'Atomicidad (Atomicity)', isCorrect: true },
          { id: 'qp3-b', text: 'Consistencia (Consistency)', isCorrect: false },
          { id: 'qp3-c', text: 'Aislamiento (Isolation)', isCorrect: false },
          { id: 'qp3-d', text: 'Durabilidad (Durability)', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-admin-ing-01',
    title: 'Trivia Exclusiva Admin: Advanced English & Idiomatic Mastery',
    description: 'Exclusivo Administradores: Gramática de nivel C1/C2, subjuntivo y expresiones idiomáticas.',
    area: 'ingles',
    difficulty: 'avanzado',
    timeLimit: 10,
    passingScore: 75,
    isPublished: true,
    isAdminOnly: true,
    categoryId: 'cat-ingles',
    questions: [
      {
        id: 'qing-1',
        text: 'What is the exact meaning of the common English idiom "to bite the bullet"?',
        explanation: '"To bite the bullet" means to face an inevitable and grim situation with fortitude.',
        orderIndex: 1,
        points: 15,
        options: [
          { id: 'qi1-a', text: 'To face an inevitable, difficult situation with courage', isCorrect: true },
          { id: 'qi1-b', text: 'To speak impulsively without measuring consequences', isCorrect: false },
          { id: 'qi1-c', text: 'To retreat from an ongoing competition', isCorrect: false },
          { id: 'qi1-d', text: 'To accept physical pain without complaining', isCorrect: false },
        ],
      },
      {
        id: 'qing-2',
        text: 'Complete with the correct inverted conditional: "_______ you require further assistance, please contact our team."',
        explanation: '"Should you require" is the formal inverted form of "If you should require".',
        orderIndex: 2,
        points: 15,
        options: [
          { id: 'qi2-a', text: 'Should', isCorrect: true },
          { id: 'qi2-b', text: 'Were', isCorrect: false },
          { id: 'qi2-c', text: 'Had', isCorrect: false },
          { id: 'qi2-d', text: 'Would', isCorrect: false },
        ],
      },
      {
        id: 'qing-3',
        text: 'Which word serves as the closest antonym to "ephemeral"?',
        explanation: 'Ephemeral means brief or fleeting; enduring is its exact opposite.',
        orderIndex: 3,
        points: 15,
        options: [
          { id: 'qi3-a', text: 'Enduring', isCorrect: true },
          { id: 'qi3-b', text: 'Transient', isCorrect: false },
          { id: 'qi3-c', text: 'Fleeting', isCorrect: false },
          { id: 'qi3-d', text: 'Momentary', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-admin-teol-01',
    title: 'Trivia Exclusiva Admin: Teología, Historia Bíblica y Filosofía',
    description: 'Exclusivo Administradores: Lenguas bíblicas, concilios ecuménicos y teología sistemática.',
    area: 'teologia',
    difficulty: 'avanzado',
    timeLimit: 12,
    passingScore: 75,
    isPublished: true,
    isAdminOnly: true,
    categoryId: 'cat-teologia',
    questions: [
      {
        id: 'qteol-1',
        text: '¿En qué idiomas originales fueron redactados los textos canónicos bíblicos?',
        explanation: 'El Antiguo Testamento en hebreo clásico con partes en arameo; el Nuevo Testamento en griego koiné.',
        orderIndex: 1,
        points: 15,
        options: [
          { id: 'qt1-a', text: 'Hebreo y Arameo (Antiguo) y Griego Koiné (Nuevo)', isCorrect: true },
          { id: 'qt1-b', text: 'Latín clásico (Antiguo) y Griego ático (Nuevo)', isCorrect: false },
          { id: 'qt1-c', text: 'Siríaco (Antiguo) y Copto antiguo (Nuevo)', isCorrect: false },
          { id: 'qt1-d', text: 'Latín de la Vulgata en ambos testamentos', isCorrect: false },
        ],
      },
      {
        id: 'qteol-2',
        text: '¿Qué concilio ecuménico convocado en el año 325 d.C. definió la doctrina de la consustancialidad (homoousios)?',
        explanation: 'El Primer Concilio de Nicea, convocado bajo el mandato del emperador Constantino I.',
        orderIndex: 2,
        points: 15,
        options: [
          { id: 'qt2-a', text: 'Primer Concilio de Nicea (325 d.C.)', isCorrect: true },
          { id: 'qt2-b', text: 'Concilio de Calcedonia (451 d.C.)', isCorrect: false },
          { id: 'qt2-c', text: 'Concilio de Éfeso (431 d.C.)', isCorrect: false },
          { id: 'qt2-d', text: 'Concilio de Trento (1545 d.C.)', isCorrect: false },
        ],
      },
      {
        id: 'qteol-3',
        text: '¿Quién fue el célebre teólogo escolástico del siglo XIII autor de la monumental "Summa Theologiae"?',
        explanation: 'Santo Tomás de Aquino, Doctor Angélico de la Iglesia.',
        orderIndex: 3,
        points: 15,
        options: [
          { id: 'qt3-a', text: 'Santo Tomás de Aquino', isCorrect: true },
          { id: 'qt3-b', text: 'San Agustín de Hipona', isCorrect: false },
          { id: 'qt3-c', text: 'San Anselmo de Canterbury', isCorrect: false },
          { id: 'qt3-d', text: 'Guillermo de Ockham', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'quiz-admin-med-01',
    title: 'Trivia Exclusiva Admin: Medicina, Farmacología y Ciencias Clínicas',
    description: 'Evaluación exclusiva para administradores de 5 preguntas sobre fisiología, farmacología clínica y neuroanatomía.',
    area: 'medicina',
    difficulty: 'avanzado',
    timeLimit: 15,
    passingScore: 80,
    isPublished: true,
    isAdminOnly: true,
    categoryId: 'cat-medicina',
    questions: [
      {
        id: 'qmed-1',
        text: '¿Cuál es el marcapasos fisiológico natural del corazón humano responsable de originar el impulso eléctrico cardíaco?',
        explanation: 'El nodo sinoauricular (nodo SA), ubicado en la pared de la aurícula derecha, posee la mayor frecuencia intrínseca de despolarización.',
        orderIndex: 1,
        points: 20,
        options: [
          { id: 'qm1-a', text: 'Nodo Sinoauricular (Nodo SA)', isCorrect: true },
          { id: 'qm1-b', text: 'Nodo Auriculoventricular (Nodo AV)', isCorrect: false },
          { id: 'qm1-c', text: 'Haz de His', isCorrect: false },
          { id: 'qm1-d', text: 'Fibras de Purkinje', isCorrect: false },
        ],
      },
      {
        id: 'qmed-2',
        text: 'En farmacología clínica, ¿qué parámetro describe el tiempo necesario para que la concentración plasmática de un fármaco disminuya en un 50%?',
        explanation: 'La vida media de eliminación (t1/2) es fundamental para determinar el intervalo de dosificación y el tiempo para alcanzar el estado de equilibrio estacionario.',
        orderIndex: 2,
        points: 20,
        options: [
          { id: 'qm2-a', text: 'Vida media de eliminación (t1/2)', isCorrect: true },
          { id: 'qm2-b', text: 'Biodisponibilidad (F)', isCorrect: false },
          { id: 'qm2-c', text: 'Volumen de distribución (Vd)', isCorrect: false },
          { id: 'qm2-d', text: 'Aclaramiento renal (Cl)', isCorrect: false },
        ],
      },
      {
        id: 'qmed-3',
        text: '¿Cuál de los siguientes pares craneales provee la inervación parasimpática principal a las vísceras torácicas y a la mayor parte del tracto digestivo?',
        explanation: 'El nervio vago (X par craneal) es el principal componente del sistema nervioso parasimpático que inerva corazón, pulmones y tracto digestivo.',
        orderIndex: 3,
        points: 20,
        options: [
          { id: 'qm3-a', text: 'Nervio Vago (Par Craneal X)', isCorrect: true },
          { id: 'qm3-b', text: 'Nervio Glosofaríngeo (Par Craneal IX)', isCorrect: false },
          { id: 'qm3-c', text: 'Nervio Trigémino (Par Craneal V)', isCorrect: false },
          { id: 'qm3-d', text: 'Nervio Hipogloso (Par Craneal XII)', isCorrect: false },
        ],
      },
      {
        id: 'qmed-4',
        text: 'En gasometría arterial, ¿qué alteración del equilibrio ácido-base se caracteriza primariamente por una disminución del bicarbonato plasmático (HCO3-) con pH bajo?',
        explanation: 'La acidosis metabólica se define por una concentración de HCO3- sérico disminuida (< 22 mEq/L) y un pH arterial bajo (< 7.35).',
        orderIndex: 4,
        points: 20,
        options: [
          { id: 'qm4-a', text: 'Acidosis metabólica', isCorrect: true },
          { id: 'qm4-b', text: 'Acidosis respiratoria', isCorrect: false },
          { id: 'qm4-c', text: 'Alcalosis metabólica', isCorrect: false },
          { id: 'qm4-d', text: 'Alcalosis respiratoria', isCorrect: false },
        ],
      },
      {
        id: 'qmed-5',
        text: '¿Cuál es la proteína plasmática más abundante sintetizada por el hígado, responsable de mantener la presión oncótica coloidosmótica intravascular?',
        explanation: 'La albúmina representa aproximadamente el 50-60% de las proteínas plasmáticas totales y es la principal responsable del mantenimiento de la presión oncótica.',
        orderIndex: 5,
        points: 20,
        options: [
          { id: 'qm5-a', text: 'Albúmina sérica', isCorrect: true },
          { id: 'qm5-b', text: 'Fibrinógeno', isCorrect: false },
          { id: 'qm5-c', text: 'Inmunoglobulina G (IgG)', isCorrect: false },
          { id: 'qm5-d', text: 'Transferrina', isCorrect: false },
        ],
      },
    ],
  },
];
