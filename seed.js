import 'dotenv/config';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;

const champions = [
  // Asesinos
  {
    name: "Zed",
    title: "El Maestro de las Sombras",
    description: "Zed es el maestro de la Orden de las Sombras, una organización que usa el arte oscuro y prohibido de la energía de la sombra para combatir la magia. Implacable y calculador, asesina sin remordimientos.",
    section: "asesino",
    region: "Noxus",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zed_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/zed/"
  },
  {
    name: "Akali",
    title: "La Asesina Renegada",
    description: "Akali abandonó el Korp Kinja para seguir su propio camino. Letal y ágil, combina velocidad y fuerza bruta para eliminar a sus objetivos con precisión quirúrgica.",
    section: "asesino",
    region: "Ionia",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Akali_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/akali/"
  },
  {
    name: "Talon",
    title: "La Hoja en las Sombras",
    description: "Talon es el Asesinos más peligroso de la Casa du Couteau. Criado en las calles de Noxus, aprendió a sobrevivir por su cuenta y ahora ejecuta misiones para los intereses del Imperio.",
    section: "asesino",
    region: "Noxus",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Talon_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/talon/"
  },
  {
    name: "Katarina",
    title: "La Cuchilla Siniestra",
    description: "Guerrera noxiana de naturaleza impulsiva, Katarina es una asesina de élite. Su capacidad para reposicionarse constantemente en combate la hace mortífera.",
    section: "asesino",
    region: "Noxus",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Katarina_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/katarina/"
  },
  {
    name: "Evelynn",
    title: "La Abrazadora de la Agonía",
    description: "Evelynn es un demonio antiguo que seduce a sus víctimas antes de infligirles un dolor indescriptible. Acecha en las sombras esperando el momento perfecto para atacar.",
    section: "asesino",
    region: "Runeterra",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Evelynn_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/evelynn/"
  },

  // Magos
  {
    name: "Lux",
    title: "La Dama de Luminosidad",
    description: "Oriunda de la familia noble Crownguard de Demacia, Lux tiene la habilidad de doblar la luz, y la ha usado desde niña para esconder su don mágico de los que temen a los Magoss.",
    section: "mago",
    region: "Demacia",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lux_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/lux/"
  },
  {
    name: "Syndra",
    title: "La Soberana Oscura",
    description: "Syndra es una maga ioniense con un poder sin igual. Nacida con una capacidad para manipular la energía inigualable, busca trascender todos los límites.",
    section: "mago",
    region: "Ionia",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Syndra_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/syndra/"
  },
  {
    name: "Orianna",
    title: "La Dama Mecánica",
    description: "Orianna es una joven cuyo cuerpo humano fue reemplazado gradualmente por piezas mecánicas. Ahora vive acompañada de una bola mágica que actúa como extensión de su voluntad.",
    section: "mago",
    region: "Zaun",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Orianna_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/orianna/"
  },
  {
    name: "Viktor",
    title: "El Heraldo de la Máquina",
    description: "Viktor ha dedicado su vida a la evolución a través de la tecnología hextech. Cree que la humanidad puede perfeccionarse fundiendo carne y máquina.",
    section: "mago",
    region: "Zaun",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Viktor_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/viktor/"
  },
  {
    name: "Annie",
    title: "La Niña Oscura",
    description: "Annie es una niña con un poder piromántico terrible. Vaga por las tierras oscuras con su oso Tibbers, buscando a alguien que juegue con ella.",
    section: "mago",
    region: "Noxus",
    difficulty: "Baja",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Annie_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/annie/"
  },

  // Luchadores
  {
    name: "Darius",
    title: "La Mano de Noxus",
    description: "Darius es el guerrero más temido de Noxus. Nacido de la pobreza, se labró un camino con pura fuerza y determinación. Para él, la fuerza es la única virtud real.",
    section: "luchador",
    region: "Noxus",
    difficulty: "Baja",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Darius_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/darius/"
  },
  {
    name: "Garen",
    title: "El Poder de Demacia",
    description: "Guerrero orgulloso de Demacia, Garen pertenece a la élite militar. Dedicado a la protección de su nación, lucha con valentía contra la magia y los enemigos de su pueblo.",
    section: "luchador",
    region: "Demacia",
    difficulty: "Baja",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Garen_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/garen/"
  },
  {
    name: "Mordekaiser",
    title: "El Señor del Metal",
    description: "Mordekaiser es un conquistador espectral cuya voluntad de hierro le permite dominar tanto a vivos como a muertos. Su armadura maciza encierra un poder oscuro inmenso.",
    section: "luchador",
    region: "Noxus",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Mordekaiser_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/mordekaiser/"
  },
  {
    name: "Fiora",
    title: "La Gran Duelista",
    description: "La espadachina más habilidosa de Valoran, Fiora es arrogante pero letal. Restauró el honor de su familia con pura destreza con la espada y no acepta ningún rival a su altura.",
    section: "luchador",
    region: "Demacia",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Fiora_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/fiora/"
  },
  {
    name: "Yasuo",
    title: "El Infortunado",
    description: "Yasuo es un espadachín ioniense acusado injustamente del asesinato de un anciano maestro. Vaga por el mundo huyendo de quienes lo persiguen mientras busca la verdad.",
    section: "luchador",
    region: "Ionia",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/yasuo/"
  },

  // Tiradores
  {
    name: "Jinx",
    title: "La Soltadora",
    description: "Jinx es una criminal impulsiva y caótica de Zaun. Siembra el pánico con su arsenal de armas explosivas, motivada puramente por el caos y la adrenalina.",
    section: "tirador",
    region: "Zaun",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jinx_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/jinx/"
  },
  {
    name: "Caitlyn",
    title: "La Sheriff de Piltover",
    description: "Caitlyn es la mejor agente de la ley de Piltover, conocida tanto por su agudo ingenio como por su rifle de precisión de largo alcance. Nunca abandona el rastro de un criminal.",
    section: "tirador",
    region: "Piltover",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Caitlyn_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/caitlyn/"
  },
  {
    name: "Jhin",
    title: "El Virtuoso",
    description: "Jhin es un Asesinos psicótico que cree que el asesinato es su arte. Opera en las sombras con cuatro balas perfectas, creando escenas macabras con una precisión casi artística.",
    section: "tirador",
    region: "Ionia",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jhin_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/jhin/"
  },
  {
    name: "Ezreal",
    title: "El Explorador Prodigioso",
    description: "Ezreal es un explorador aventurero de Piltover con una reliquia mística incrustada en su brazo. Confiado y audaz, se lanza a las mazmorras más peligrosas en busca de artefactos.",
    section: "tirador",
    region: "Piltover",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ezreal_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/ezreal/"
  },
  {
    name: "Ashe",
    title: "La Arquera de Hielo",
    description: "Ashe es la reina guerrera de la tribu Avarosa de las Freljord. Maneja el poder del hielo eterno heredado de la bruja legendaria Avarosa, buscando unificar a las tribus del norte.",
    section: "tirador",
    region: "Freljord",
    difficulty: "Baja",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ashe_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/ashe/"
  },

  // Soportes
  {
    name: "Thresh",
    title: "El Guardián de las Cadenas",
    description: "Thresh es un espectro sádico que colecciona almas. Cruel y calculador, atormenta a sus víctimas por el mero placer de verlas sufrir, sirviendo como carcelero de los condenados.",
    section: "soporte",
    region: "Shadow Isles",
    difficulty: "Alta",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Thresh_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/thresh/"
  },
  {
    name: "Lulu",
    title: "La Hada Encantadora",
    description: "Lulu es una yordle que pasó años en el reino feérico aprendiendo magia peculiar. Sus hechizos transforman la realidad de maneras extravagantes, protegiendo a sus aliados con alegría.",
    section: "soporte",
    region: "Bandlewood",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lulu_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/lulu/"
  },
  {
    name: "Soraka",
    title: "La Hija de las Estrellas",
    description: "Soraka es un ser celestial que renunció a su inmortalidad por amor a los mortales. Ahora recorre el mundo curando a los heridos, guiada por la compasión.",
    section: "soporte",
    region: "Ionia",
    difficulty: "Baja",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Soraka_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/soraka/"
  },
  {
    name: "Leona",
    title: "La Aurora Radiante",
    description: "Leona es una guerrera de los Solari que canaliza el poder del sol a través de su escudo y espada. Protectora feroz, representa la luz que aleja las tinieblas.",
    section: "soporte",
    region: "Targon",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Leona_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/leona/"
  },
  {
    name: "Nautilus",
    title: "El Titan de las Profundidades",
    description: "Nautilus es un marinero olvidado que fue arrastrado al fondo del mar y resucitó como un coloso. Ahora vaga por las profundidades, arrastrando a los olvidados a las sombras.",
    section: "soporte",
    region: "Bilgewater",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nautilus_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/nautilus/"
  },

  // Tanques
  {
    name: "Malphite",
    title: "Fragmento del Monolito",
    description: "Malphite es un ser hecho de roca primigenia. Sirve como guardián del orden en un mundo caótico, resistiendo el paso del tiempo como una montaña inamovible.",
    section: "tanque",
    region: "Ixtal",
    difficulty: "Baja",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Malphite_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/malphite/"
  },
  {
    name: "Cho'Gath",
    title: "El Terror del Vacío",
    description: "Nacido del Vacío, Cho'Gath es una pesadilla de evolución sin fin. Se alimenta de todo lo que encuentra, creciendo en tamaño y poder sin límite aparente.",
    section: "tanque",
    region: "Void",
    difficulty: "Baja",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Chogath_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/chogath/"
  },
  {
    name: "Ornn",
    title: "El Fuego Bajo la Montaña",
    description: "Ornn es el dios semitán del fuego y la forja. Vive en el aislamiento de las montañas volcánicas, creando obras maestras para nadie, apartado del mundo que lo rechazó.",
    section: "tanque",
    region: "Freljord",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ornn_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/ornn/"
  },
  {
    name: "Sion",
    title: "El Corazón Inmortal de Noxus",
    description: "Sion fue un guerrero noxiano que murió en combate y fue reanimado como una máquina de guerra imparable. Ahora es una fuerza de destrucción sin memoria de lo que fue.",
    section: "tanque",
    region: "Noxus",
    difficulty: "Media",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sion_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/sion/"
  },
  {
    name: "Rammus",
    title: "El Armadillo",
    description: "Rammus es uno de los seres más enigmáticos de Valoran. Su origen es desconocido, pero su presencia genera fascinación y reverencia en todos los que lo encuentran. Ok.",
    section: "tanque",
    region: "Shurima",
    difficulty: "Baja",
    img: "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Rammus_0.jpg",
    link: "https://www.leagueoflegends.com/es-es/champions/rammus/"
  }
];

// Clientes de ejemplo
const clients = [
  {
    nombre: "Riot Studio Buenos Aires",
    foto: "https://picsum.photos/seed/riot-studio/300/300",
    descripcion: "Estudio local que encarga contenido y experiencias temáticas de League of Legends.",
    createdAt: new Date(),
  },
  {
    nombre: "Fnatic Esports",
    foto: "https://picsum.photos/seed/fnatic/300/300",
    descripcion: "Organización de esports que solicita material de análisis de campeones para sus jugadores.",
    createdAt: new Date(),
  },
];

// Limpia las colecciones y carga clientes y campeones de ejemplo
const seed = async () => {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log('✅ Conectado a MongoDB');

    const db = client.db();
    const championsCollection = db.collection('Champions');
    const clientsCollection = db.collection('Clients');

    await championsCollection.deleteMany({});
    await clientsCollection.deleteMany({});
    console.log('🗑️  Colecciones limpiadas');

    const insertedClients = await clientsCollection.insertMany(clients);
    const clientIds = Object.values(insertedClients.insertedIds);
    console.log(`✅ ${clientIds.length} clientes insertados correctamente`);

    const championsWithMeta = champions.map((champ, index) => ({
      ...champ,
      section: champ.section.toLowerCase(),
      clientId: index % 2 === 0 ? clientIds[0] : clientIds[1],
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    const insertedChampions = await championsCollection.insertMany(championsWithMeta);
    console.log(`✅ ${Object.keys(insertedChampions.insertedIds).length} campeones insertados correctamente`);

    await client.close();
    console.log('🔌 Conexión cerrada');
  } catch (error) {
    console.error('❌ Error en seed:', error.message);
    process.exit(1);
  }
};

seed();
