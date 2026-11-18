// prisma/seed.ts — Datos de prueba completos para CulturaViva

import { PrismaClient, Role, CulturalArea, DifficultyLevel } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando carga de lecciones y cuestionarios de prueba...');

  // ── 1. Usuarios base ──────────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash('Admin1234!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@triviaapp.com' },
    update: {},
    create: {
      email: 'admin@triviaapp.com',
      username: 'admin',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'Sistema',
      role: Role.administrador,
    },
  });

  const teacher = await prisma.user.upsert({
    where: { email: 'maestro@triviaapp.com' },
    update: {},
    create: {
      email: 'maestro@triviaapp.com',
      username: 'maestro01',
      password: hashedPassword,
      firstName: 'Juan',
      lastName: 'Pérez',
      role: Role.maestro,
    },
  });

  const student = await prisma.user.upsert({
    where: { email: 'alumno@triviaapp.com' },
    update: {},
    create: {
      email: 'alumno@triviaapp.com',
      username: 'alumno01',
      password: hashedPassword,
      firstName: 'María',
      lastName: 'García',
      role: Role.alumno,
    },
  });

  // Progreso inicial para el alumno
  await prisma.progress.upsert({
    where: { userId: student.id },
    update: {},
    create: { userId: student.id },
  });

  console.log('✅ Usuarios y progreso verificados');

  // ── 2. Categorías Culturales ──────────────────────────────────────────
  const catHistoria = await prisma.category.upsert({
    where: { name: 'Historia de México' },
    update: {},
    create: {
      name: 'Historia de México',
      area: CulturalArea.historia,
      description: 'Desde Mesoamérica, la Independencia de 1810 y la Revolución hasta la época moderna.',
      imageUrl: '/images/categories/historia.jpg',
    },
  });

  const catTradiciones = await prisma.category.upsert({
    where: { name: 'Tradiciones Mexicanas' },
    update: {},
    create: {
      name: 'Tradiciones Mexicanas',
      area: CulturalArea.tradiciones,
      description: 'Día de Muertos, Guelaguetza, fiestas patronales y la rica herencia inmaterial de los pueblos.',
      imageUrl: '/images/categories/tradiciones.jpg',
    },
  });

  const catGastro = await prisma.category.upsert({
    where: { name: 'Gastronomía Mexicana' },
    update: {},
    create: {
      name: 'Gastronomía Mexicana',
      area: CulturalArea.gastronomia,
      description: 'Patrimonio de la Humanidad: nixtamalización, moles regionales, cacao y saberes culinarios.',
      imageUrl: '/images/categories/gastronomia.jpg',
    },
  });

  const catArte = await prisma.category.upsert({
    where: { name: 'Arte Mexicano' },
    update: {},
    create: {
      name: 'Arte Mexicano',
      area: CulturalArea.arte,
      description: 'Muralismo, alebrijes, cerámica de Talavera, literatura, mariachi y artes visuales.',
      imageUrl: '/images/categories/arte.jpg',
    },
  });

  console.log('✅ 4 Categorías temáticas listas');

  // ── 3. Insignias del Sistema ──────────────────────────────────────────
  const badgesData = [
    {
      name: 'Primer Paso',
      description: 'Completaste tu primer cuestionario cultural.',
      imageUrl: '/images/badges/primer-paso.svg',
      condition: 'Completar 1 cuestionario',
      pointsReward: 50,
    },
    {
      name: 'Explorador Cultural',
      description: 'Completaste cuestionarios en las 4 áreas temáticas.',
      imageUrl: '/images/badges/explorador.svg',
      condition: 'Completar al menos 1 quiz de cada área cultural',
      pointsReward: 200,
    },
    {
      name: 'Racha de Conocimiento',
      description: 'Mantuviste una racha de estudio constante.',
      imageUrl: '/images/badges/racha7.svg',
      condition: 'Mantener una racha activa',
      pointsReward: 150,
    },
    {
      name: 'Maestro de la Trivia',
      description: 'Obtuviste puntaje perfecto (100%) en cuestionarios de prueba.',
      imageUrl: '/images/badges/maestro.svg',
      condition: 'Puntaje de 100% en cuestionario',
      pointsReward: 300,
    },
  ];

  for (const b of badgesData) {
    await prisma.badge.upsert({
      where: { name: b.name },
      update: {},
      create: b,
    });
  }
  console.log('✅ Insignias del sistema listas');

  // ── 4. Lecciones de Prueba ────────────────────────────────────────────
  const lessonsData = [
    // HISTORIA
    {
      id: 'lesson-hist-01',
      title: 'La Independencia de México (1810-1821)',
      summary: 'Del Grito de Dolores a la entrada triunfal del Ejército Trigarante.',
      content: `### Antecedentes y Comienzo
En la madrugada del **16 de septiembre de 1810**, el cura **Miguel Hidalgo y Costilla** hizo repicar las campanas de la parroquia de Dolores (hoy Dolores Hidalgo, Guanajuato) llamando a la rebelión popular contra el dominio virreinal español.

### Fases del Movimiento
1. **Iniciación (1810-1811):** Encabezada por Miguel Hidalgo e Ignacio Allende. Tras las batallas del Monte de las Cruces y el Puente de Calderón, los caudillos fueron capturados y fusilados en Chihuahua.
2. **Organización (1811-1815):** Liderada por **José María Morelos y Pavón**, quien proclamó los *Sentimientos de la Nación* y organizó el Congreso de Chilpancingo.
3. **Resistencia (1815-1820):** Guerra de guerrillas sostenida por **Vicente Guerrero** y Guadalupe Victoria en el sur del país.
4. **Consumación (1821):** El pacto entre Vicente Guerrero y Agustín de Iturbide (Abrazo de Acatempan) derivó en el **Plan de Iguala**. El 27 de septiembre de 1821, el Ejército Trigarante entró triunfalmente a la Ciudad de México.`,
      area: CulturalArea.historia,
      difficulty: DifficultyLevel.basico,
      orderIndex: 1,
      categoryId: catHistoria.id,
    },
    {
      id: 'lesson-hist-02',
      title: 'Las Grandes Civilizaciones Mesoamericanas',
      summary: 'Olmecas, Teotihuacanos, Mayas y Mexicas: arquitectura, calendario y cosmovisión.',
      content: `### La Cultura Madre: Los Olmecas
Desarrollada en la región costera del Golfo de México (sur de Veracruz y Tabasco) entre el 1500 a.C. y el 400 a.C., la cultura **Olmeca** introdujo las cabezas colosales de basalto, los sistemas iniciales de escritura y el juego de pelota ritual.

### Teotihuacán: La Ciudad de los Dioses
Situada en el Altiplano Central, Teotihuacán fue una de las mayores urbes del mundo antiguo. Destacan la **Pirámide del Sol**, la **Pirámide de la Luna** y la Calzada de los Muertos, ejes de una sociedad multiétnica y comercial.

### Los Mayas y los Mexicas
- **Los Mayas:** Desarrollaron el calendario más preciso de la antigüedad, el concepto matemático del cero y admirables ciudades-estado como Palenque, Calakmul, Chichén Itzá y Tikal.
- **Los Mexicas (Aztecas):** Fundaron en 1325 **México-Tenochtitlan** sobre el lago de Texcoco, convirtiéndose en el imperio militar dominante hasta la llegada de Hernán Cortés en 1519.`,
      area: CulturalArea.historia,
      difficulty: DifficultyLevel.intermedio,
      orderIndex: 2,
      categoryId: catHistoria.id,
    },
    {
      id: 'lesson-hist-03',
      title: 'La Revolución Mexicana de 1910',
      summary: 'La caída de Porfirio Díaz, las demandas agraristas y la Constitución de 1917.',
      content: `### El Llamado a las Armas
Bajo el lema **"Sufragio efectivo, no reelección"**, Francisco I. Madero convocó en el **Plan de San Luis** a iniciar el levantamiento armado el **20 de noviembre de 1910** para poner fin a más de 30 años de dictadura porfirista.

### Corrientes Revolucionarias
- **Emiliano Zapata:** Caudillo del sur que abanderó el agrarismo campesino con el **Plan de Ayala** (*"La tierra es de quien la trabaja"*).
- **Francisco Villa:** Comandante de la legendaria División del Norte en Chihuahua y Durango.
- **Venustiano Carranza:** Líder constitucionalista que convocó al Congreso de Querétaro.

### Consecuencia Histórica
La Revolución culminó institucionalmente con la promulgación de la **Constitución Política de 1917**, pionera mundial en plasmar garantías sociales (educación pública art. 3°, propiedad comunal de tierras art. 27° y derechos laborales art. 123°).`,
      area: CulturalArea.historia,
      difficulty: DifficultyLevel.intermedio,
      orderIndex: 3,
      categoryId: catHistoria.id,
    },

    // TRADICIONES
    {
      id: 'lesson-trad-01',
      title: 'El Día de Muertos: Memoria y Ritual Ancestral',
      summary: 'Significado de los altares de ofrenda, cempasúchil, copal y cosmovisión.',
      content: `### Un Encuentro entre Dos Mundos
Celebrado anualmente el **1 y 2 de noviembre**, el Día de Muertos combina raíces prehispánicas (la conmemoración a Mictecacíhuatl) con las festividades católicas de Todos los Santos y Fieles Difuntos. En 2008 fue inscrito como **Patrimonio Cultural Inmaterial de la Humanidad**.

### Elementos Fundamentales de la Ofrenda
- **Flor de Cempasúchil:** Su color anaranjado encendido y aroma guían a las almas desde el inframundo hasta su antiguo hogar.
- **Sal y Agua:** La sal purifica el alma en su viaje y el agua calma la sed del difunto.
- **Copal e Incienso:** Limpia el espacio de malos espíritus para permitir la visita sagrada.
- **Pan de Muerto:** Con su forma circular que representa el ciclo de la vida y relieves que simulan huesitos.
- **Fotografía y Platillos Favoritos:** Para recordar y agasajar a los seres queridos ausentes.`,
      area: CulturalArea.tradiciones,
      difficulty: DifficultyLevel.basico,
      orderIndex: 1,
      categoryId: catTradiciones.id,
    },
    {
      id: 'lesson-trad-02',
      title: 'La Guelaguetza y los Lunes del Cerro',
      summary: 'La gran fiesta de hermandad y compartencia de las 8 regiones de Oaxaca.',
      content: `### Significado Zapoteco
La palabra **Guelaguetza** proviene del vocablo zapoteco *guendalezaa*, que significa **"ofrenda, presente o cumplimiento"**; encarna la práctica comunitaria de ayudarse mutuamente en momentos importantes.

### La Celebración en el Cerro del Fortín
Se lleva a cabo durante los dos lunes siguientes al 16 de julio (excepto si coincide con el 18 de julio, aniversario luctuoso de Benito Juárez). Las delegaciones de las **8 regiones de Oaxaca** (Cañada, Costa, Istmo, Mixteca, Papaloapan, Sierra Sur, Sierra Norte y Valles Centrales) presentan:
- La Danza de la Pluma (conquista y cosmovisión indígena).
- El Baile Flor de Piña (representativo del Papaloapan y Tuxtepec).
- Los sones y chilenas de la Costa y los alegres sones istmeños acompañados de la Sandunga.`,
      area: CulturalArea.tradiciones,
      difficulty: DifficultyLevel.intermedio,
      orderIndex: 2,
      categoryId: catTradiciones.id,
    },

    // GASTRONOMÍA
    {
      id: 'lesson-gastro-01',
      title: 'La Nixtamalización: La Ciencia Milenaria del Maíz',
      summary: 'El proceso alcalino con cal que transformó la nutrición mesoamericana.',
      content: `### El Milagro Alimentario Mesoamericano
La **nixtamalización** (del náhuatl *nextli*, ceniza, y *tamalli*, masa de maíz) consiste en cocinar los granos secos de maíz en agua con hidróxido de calcio (**cal viva**) y dejarlos reposar.

### Beneficios Nutricionales y Tecnológicos
1. **Desprende el hollejo (pericarpio):** Facilita que el grano se pueda moler finamente para formar masa elástica.
2. **Libera la niacina (Vitamina B3):** En el grano crudo la niacina está ligada e inaccesible; la cal la bio-disponibiliza, previniendo enfermedades como la pelagra.
3. **Aporte de calcio:** Multiplica por más de 20 el contenido de calcio absorbible en la tortilla y derivados.
4. **Base de la cocina nacional:** Sin la nixtamalización no existirían la tortilla, los tlacoyos, sopes, huaraches, totopos ni tamales.`,
      area: CulturalArea.gastronomia,
      difficulty: DifficultyLevel.basico,
      orderIndex: 1,
      categoryId: catGastro.id,
    },
    {
      id: 'lesson-gastro-02',
      title: 'El Mole y los Chiles en Nogada: Joyas Culinarias',
      summary: 'El mestizaje perfecto entre ingredientes prehispánicos y técnicas novohispanas.',
      content: `### El Mole: Sinfonía de Sabores
Con más de 50 variedades documentadas, el mole es el clímax del sincretismo mexicano. El **Mole Poblano** y los **7 Moles de Oaxaca** (negro, rojo, coloradito, amarillo, verde, chichilo y manchamanteles) combinan chiles secos (ancho, pasilla, mulato), semillas tostadas, chocolate amargo, plátano macho y especias finas.

### Chiles en Nogada: El Orgullo Tricolor
Creados tradicionalmente en 1821 por las monjas agustinas del Convento de Santa Mónica en Puebla para celebrar el cumpleaños de **Agustín de Iturbide** y los Tratados de Córdoba.
- **Verde:** Chile poblano relleno de carne picada con frutos de temporada (manzana panochera, pera lechera, durazno criollo).
- **Blanco:** Salsa de nuez de Castilla fresca (*nogada*) y queso de cabra.
- **Rojo:** Granos de granada fresca y hojas de perejil, simulando los tres colores de la bandera trigarante.`,
      area: CulturalArea.gastronomia,
      difficulty: DifficultyLevel.intermedio,
      orderIndex: 2,
      categoryId: catGastro.id,
    },

    // ARTE
    {
      id: 'lesson-arte-01',
      title: 'El Muralismo Mexicano: Arte para el Pueblo',
      summary: 'Rivera, Orozco y Siqueiros convirtieron los muros públicos en lecciones de identidad.',
      content: `### El Movimiento Plástico Posrevolucionario
Tras la Revolución Mexicana, el Ministro de Educación **José Vasconcelos** comisionó a jóvenes artistas para que plasmaran en los muros de edificios públicos la historia, luchas y dignidad de los pueblos originarios y obreros.

### "Los Tres Grandes"
1. **Diego Rivera:** Maestro del detalle narrativo y la epopeya histórica. Sus murales en el Palacio Nacional y la Secretaría de Educación Pública retratan la evolución social de México.
2. **José Clemente Orozco:** Con un estilo expresionista, dramático y desgarrador. Su obra cumbre, *El Hombre en Llamas*, corona la cúpula del **Hospicio Cabañas** en Guadalajara.
3. **David Alfaro Siqueiros:** Pionero técnico y revolucionario político radical. Empleó perspectivas aceleradas, pistolas de aire y resinas sintéticas (*Polyforum Cultural Siqueiros*).`,
      area: CulturalArea.arte,
      difficulty: DifficultyLevel.intermedio,
      orderIndex: 1,
      categoryId: catArte.id,
    },
    {
      id: 'lesson-arte-02',
      title: 'Alebrijes y Talavera: Maestría Artesanal Mexicana',
      summary: 'La fantasía onírica de la cartonería y la cerámica virreinal con denominación de origen.',
      content: `### Los Alebrijes: Delirio y Cartonería
Nacieron en la década de 1930 en la Ciudad de México creados por el cartonero **Pedro Linares López**. Durante una grave enfermedad con fiebre alta, soñó con un bosque donde animales fantásticos (un burro con alas de mariposa, un gallo con cuernos de toro) gritaban al unísono: *"¡Alebrijes, alebrijes!"*. En Oaxaca, los artesanos de San Martín Tilcajete y Arrazola adaptaron la idea tallando figuras similares en **madera de copal**.

### La Cerámica de Talavera
Traída de España a la ciudad de **Puebla** en el siglo XVI, la Talavera poblana cuenta con **Denominación de Origen**. Requiere arcillas locales de la región, un vidriado estannífero elaborado con estaño y plomo, y decorado artesanal a mano únicamente con pigmentos minerales tradicionales: azul cobalto, amarillo, verde, naranja y negro.`,
      area: CulturalArea.arte,
      difficulty: DifficultyLevel.basico,
      orderIndex: 2,
      categoryId: catArte.id,
    },
  ];

  for (const l of lessonsData) {
    await prisma.lesson.upsert({
      where: { id: l.id },
      update: {
        title: l.title,
        summary: l.summary,
        content: l.content,
        area: l.area,
        difficulty: l.difficulty,
        isPublished: true,
        orderIndex: l.orderIndex,
        categoryId: l.categoryId,
      },
      create: {
        id: l.id,
        title: l.title,
        summary: l.summary,
        content: l.content,
        area: l.area,
        difficulty: l.difficulty,
        isPublished: true,
        orderIndex: l.orderIndex,
        categoryId: l.categoryId,
      },
    });
  }
  console.log(`✅ ${lessonsData.length} Lecciones detalladas guardadas`);

  // ── 5. Cuestionarios / Trivias de Prueba ──────────────────────────────
  // Eliminamos quizzes previos si existieran para re-crear con preguntas limpias
  await prisma.quiz.deleteMany({
    where: {
      id: { in: ['quiz-hist-01', 'quiz-hist-02', 'quiz-trad-01', 'quiz-gastro-01', 'quiz-arte-01'] },
    },
  });

  const quizzesData = [
    // 1. QUIZ HISTORIA 1
    {
      id: 'quiz-hist-01',
      title: 'Trivia: Ruta de la Independencia de México',
      description: 'Pon a prueba tus conocimientos sobre los sucesos y personajes clave de 1810 a 1821.',
      area: CulturalArea.historia,
      difficulty: DifficultyLevel.basico,
      timeLimit: 10,
      passingScore: 60,
      categoryId: catHistoria.id,
      questions: [
        {
          text: '¿En qué fecha y lugar inició el cura Miguel Hidalgo el movimiento independentista?',
          explanation: 'El 16 de septiembre de 1810 en Dolores, Guanajuato, convocando al pueblo con las campanas parroquiales.',
          points: 10,
          options: [
            { text: '16 de septiembre de 1810 en Dolores, Guanajuato', isCorrect: true },
            { text: '20 de noviembre de 1910 en San Luis Potosí', isCorrect: false },
            { text: '5 de mayo de 1862 en Puebla', isCorrect: false },
            { text: '27 de septiembre de 1821 en la Ciudad de México', isCorrect: false },
          ],
        },
        {
          text: '¿Quién escribió el célebre documento ideológico "Sentimientos de la Nación"?',
          explanation: 'José María Morelos y Pavón lo presentó en 1813 ante el Congreso de Chilpancingo.',
          points: 10,
          options: [
            { text: 'José María Morelos y Pavón', isCorrect: true },
            { text: 'Agustín de Iturbide', isCorrect: false },
            { text: 'Benito Juárez', isCorrect: false },
            { text: 'Ignacio Allende', isCorrect: false },
          ],
        },
        {
          text: '¿Qué acontecimiento militar selló la consumación de la Independencia en 1821?',
          explanation: 'La entrada del Ejército Trigarante a la Ciudad de México el 27 de septiembre de 1821.',
          points: 10,
          options: [
            { text: 'La entrada triunfal del Ejército Trigarante a la capital', isCorrect: true },
            { text: 'La batalla del Castillo de Chapultepec', isCorrect: false },
            { text: 'La promulgación de la Constitución de Apatzingán', isCorrect: false },
            { text: 'El fusilamiento de Maximiliano de Habsburgo', isCorrect: false },
          ],
        },
        {
          text: '¿Qué documento oficial reconoció formalmente la independencia por parte del Virrey Juan O\'Donojú?',
          explanation: 'Los Tratados de Córdoba, firmados el 24 de agosto de 1821 en Veracruz.',
          points: 10,
          options: [
            { text: 'Los Tratados de Córdoba', isCorrect: true },
            { text: 'El Plan de Iguala', isCorrect: false },
            { text: 'El Tratado de Guadalupe Hidalgo', isCorrect: false },
            { text: 'Las Leyes de Reforma', isCorrect: false },
          ],
        },
      ],
    },

    // 2. QUIZ HISTORIA 2
    {
      id: 'quiz-hist-02',
      title: 'Trivia: Mesoamérica y Grandes Ciudades Prehispánicas',
      description: 'Demuestra cuánto sabes sobre las civilizaciones originarias de nuestro territorio.',
      area: CulturalArea.historia,
      difficulty: DifficultyLevel.intermedio,
      timeLimit: 8,
      passingScore: 70,
      categoryId: catHistoria.id,
      questions: [
        {
          text: '¿Cuál civilización es conocida tradicionalmente como la "Cultura Madre" de Mesoamérica?',
          explanation: 'Los Olmecas, establecidos en Veracruz y Tabasco hacia el 1500 a.C.',
          points: 10,
          options: [
            { text: 'Cultura Olmeca', isCorrect: true },
            { text: 'Cultura Mexica', isCorrect: false },
            { text: 'Cultura Tolteca', isCorrect: false },
            { text: 'Cultura Purépecha', isCorrect: false },
          ],
        },
        {
          text: '¿En qué año se fundó la gran México-Tenochtitlan según las crónicas históricas?',
          explanation: 'En el año 1325 (2 Casa en el calendario mexica), sobre un islote del lago de Texcoco.',
          points: 10,
          options: [
            { text: '1325 d.C.', isCorrect: true },
            { text: '1492 d.C.', isCorrect: false },
            { text: '900 a.C.', isCorrect: false },
            { text: '1521 d.C.', isCorrect: false },
          ],
        },
        {
          text: '¿Qué civilización mesoamericana utilizó de manera formal el concepto matemático del cero?',
          explanation: 'Los Mayas contaban con un sistema vigesimal posicional que incluía el cero representado por un caracol.',
          points: 10,
          options: [
            { text: 'La civilización Maya', isCorrect: true },
            { text: 'Los Teotihuacanos', isCorrect: false },
            { text: 'Los Zapotecas', isCorrect: false },
            { text: 'Los Chichimecas', isCorrect: false },
          ],
        },
      ],
    },

    // 3. QUIZ TRADICIONES 1
    {
      id: 'quiz-trad-01',
      title: 'Trivia: Día de Muertos y Ofrendas Tradicionales',
      description: 'Símbolos, flores, aromas y el significado del retorno anual de nuestros antepasados.',
      area: CulturalArea.tradiciones,
      difficulty: DifficultyLevel.basico,
      timeLimit: 10,
      passingScore: 60,
      categoryId: catTradiciones.id,
      questions: [
        {
          text: '¿Qué papel cumple la flor de cempasúchil en la tradición de las ofrendas?',
          explanation: 'Su color vibrante y fragancia marcan el sendero que guía a las almas hasta su altar.',
          points: 10,
          options: [
            { text: 'Guiar a los espíritus con su color y aroma', isCorrect: true },
            { text: 'Espantar a los malos espíritus', isCorrect: false },
            { text: 'Servir exclusivamente como adorno estético', isCorrect: false },
            { text: 'Representar la riqueza material', isCorrect: false },
          ],
        },
        {
          text: '¿Qué elemento del altar de muertos simboliza la purificación del alma?',
          explanation: 'La sal es el elemento purificador para que el cuerpo no se corrompa en el viaje.',
          points: 10,
          options: [
            { text: 'La sal', isCorrect: true },
            { text: 'El agua', isCorrect: false },
            { text: 'El cempasúchil', isCorrect: false },
            { text: 'El pan de muerto', isCorrect: false },
          ],
        },
        {
          text: '¿De qué estado de la República es originaria la máxima fiesta de la Guelaguetza?',
          explanation: 'Oaxaca, celebrada cada mes de julio en los Lunes del Cerro.',
          points: 10,
          options: [
            { text: 'Oaxaca', isCorrect: true },
            { text: 'Yucatán', isCorrect: false },
            { text: 'Michoacán', isCorrect: false },
            { text: 'Jalisco', isCorrect: false },
          ],
        },
        {
          text: '¿Qué representan los relieves en cruz que adornan el tradicional pan de muerto?',
          explanation: 'Simulan los huesos del difunto y las lágrimas derramadas por los que partieron.',
          points: 10,
          options: [
            { text: 'Los huesos del difunto y las lágrimas derramadas', isCorrect: true },
            { text: 'Las 4 estaciones del año', isCorrect: false },
            { text: 'Los cuatro puntos cardinales prehispánicos', isCorrect: false },
            { text: 'Espigas de trigo colonial', isCorrect: false },
          ],
        },
      ],
    },

    // 4. QUIZ GASTRONOMÍA 1
    {
      id: 'quiz-gastro-01',
      title: 'Trivia: Sabores y Herencia de la Cocina Mexicana',
      description: 'Patrimonio de la Humanidad, ingredientes ancestrales y secretos de la nixtamalización.',
      area: CulturalArea.gastronomia,
      difficulty: DifficultyLevel.basico,
      timeLimit: 10,
      passingScore: 60,
      categoryId: catGastro.id,
      questions: [
        {
          text: '¿En qué año fue reconocida la Gastronomía Tradicional Mexicana como Patrimonio Cultural Inmaterial por la UNESCO?',
          explanation: 'En noviembre de 2010 en Nairobi, Kenia, destacando el paradigma de Michoacán.',
          points: 10,
          options: [
            { text: '2010', isCorrect: true },
            { text: '2000', isCorrect: false },
            { text: '2015', isCorrect: false },
            { text: '1995', isCorrect: false },
          ],
        },
        {
          text: '¿Qué ingrediente alcalino se añade al agua durante la nixtamalización del maíz?',
          explanation: 'Hidróxido de calcio (cal viva apagada o ceniza de leña), que ablanda el grano y libera la niacina.',
          points: 10,
          options: [
            { text: 'Cal viva / hidróxido de calcio', isCorrect: true },
            { text: 'Bicarbonato de sodio', isCorrect: false },
            { text: 'Sal de mar molida', isCorrect: false },
            { text: 'Vinagre de caña', isCorrect: false },
          ],
        },
        {
          text: '¿Qué platillo poblano tradicional fue servido a Agustín de Iturbide para conmemorar los colores de la bandera?',
          explanation: 'Los Chiles en Nogada, creados por monjas agustinas poblanas con perejil, nogada y granada.',
          points: 10,
          options: [
            { text: 'Los Chiles en Nogada', isCorrect: true },
            { text: 'El Pozole verde', isCorrect: false },
            { text: 'Las Enchiladas suizas', isCorrect: false },
            { text: 'El Pipián rojo', isCorrect: false },
          ],
        },
        {
          text: '¿Cuántos moles emblemáticos se conocen tradicionalmente en el estado de Oaxaca?',
          explanation: 'Los famosos "7 moles de Oaxaca": negro, amarillo, coloradito, verde, rojo, chichilo y manchamanteles.',
          points: 10,
          options: [
            { text: '7 moles', isCorrect: true },
            { text: '3 moles', isCorrect: false },
            { text: '12 moles', isCorrect: false },
            { text: '5 moles', isCorrect: false },
          ],
        },
      ],
    },

    // 5. QUIZ ARTE 1
    {
      id: 'quiz-arte-01',
      title: 'Trivia: Grandes Maestros del Muralismo y Arte Popular',
      description: 'Diego Rivera, Siqueiros, Orozco, alebrijes y la cerámica poblana.',
      area: CulturalArea.arte,
      difficulty: DifficultyLevel.intermedio,
      timeLimit: 10,
      passingScore: 70,
      categoryId: catArte.id,
      questions: [
        {
          text: '¿Quiénes integran la célebre tríada conocida como "Los Tres Grandes" del muralismo mexicano?',
          explanation: 'Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros.',
          points: 10,
          options: [
            { text: 'Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros', isCorrect: true },
            { text: 'Rufino Tamayo, Frida Kahlo y Saturnino Herrán', isCorrect: false },
            { text: 'Dr. Atl, José María Velasco y Joaquín Clausell', isCorrect: false },
            { text: 'José Luis Cuevas, Manuel Felguérez y Vicente Rojo', isCorrect: false },
          ],
        },
        {
          text: '¿Quién fue el artesano cartonero que soñó y bautizó por primera vez a los "Alebrijes"?',
          explanation: 'Pedro Linares López en la Ciudad de México hacia finales de la década de 1930.',
          points: 10,
          options: [
            { text: 'Pedro Linares López', isCorrect: true },
            { text: 'Manuel Jiménez Ramírez', isCorrect: false },
            { text: 'Hermenegildo Bustos', isCorrect: false },
            { text: 'Francisco Toledo', isCorrect: false },
          ],
        },
        {
          text: '¿En qué icónico edificio de Guadalajara se encuentra el mural "El Hombre en Llamas" de Orozco?',
          explanation: 'En la cúpula central de la capilla mayor del Hospicio Cabañas (Patrimonio UNESCO).',
          points: 10,
          options: [
            { text: 'Hospicio Cabañas', isCorrect: true },
            { text: 'Teatro Degollado', isCorrect: false },
            { text: 'Palacio de Bellas Artes', isCorrect: false },
            { text: 'Museo Nacional de Antropología', isCorrect: false },
          ],
        },
        {
          text: '¿Qué tipo de cerámica mexicana cuenta con Denominación de Origen en Puebla y Tlaxcala?',
          explanation: 'La Talavera, producida bajo estrictas normas artesanales de tradición novohispana.',
          points: 10,
          options: [
            { text: 'Talavera', isCorrect: true },
            { text: 'Barro negro', isCorrect: false },
            { text: 'Barro canelo', isCorrect: false },
            { text: 'Mayólica guanajuatense', isCorrect: false },
          ],
        },
      ],
    },
  ];

  for (const q of quizzesData) {
    await prisma.quiz.create({
      data: {
        id: q.id,
        title: q.title,
        description: q.description,
        area: q.area,
        difficulty: q.difficulty,
        timeLimit: q.timeLimit,
        passingScore: q.passingScore,
        isPublished: true,
        categoryId: q.categoryId,
        createdById: teacher.id,
        questions: {
          create: q.questions.map((quest, qIdx) => ({
            text: quest.text,
            explanation: quest.explanation,
            orderIndex: qIdx + 1,
            points: quest.points,
            options: {
              create: quest.options.map((opt, oIdx) => ({
                text: opt.text,
                isCorrect: opt.isCorrect,
                orderIndex: oIdx + 1,
              })),
            },
          })),
        },
      },
    });
  }

  console.log(`✅ ${quizzesData.length} Cuestionarios interactivos con preguntas y opciones creados`);
  console.log('\n🎉 Base de datos poblada exitosamente con lecciones y trivias de prueba!');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
