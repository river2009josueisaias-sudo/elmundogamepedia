// Base de datos completa de juegos
const juegos = {
  "Minecraft": {
    titulo: "Minecraft",
    desarrollador: "Mojang",
    genero: "Sandbox, Aventura",
    anio: 2011,
    descripcion: "Minecraft es un juego de mundo abierto donde los jugadores pueden explorar, recolectar recursos, construir estructuras y sobrevivir en un entorno generado por bloques. No tiene una historia fija, lo que permite al jugador crear su propia aventura y objetivos. El juego incluye modos de supervivencia, creativo y aventura, cada uno con diferentes reglas y desafíos. Minecraft ha ha evolucionado con actualizaciones que añaden nuevos bloques, criaturas y mecánicas de juego, manteniendo una comunidad activa y creativa. Los jugadores pueden personalizar su experiencia con mods y servidores, lo que amplía aún más las posibilidades de juego.",
    portada: "img/minecraft.jpg",
    videoId: "hX4itzvFxZo",
    descargaUrl: "https://www.minecraft.net"
  },
  "Fortnite": {
    titulo: "Fortnite",
    desarrollador: "Epic Games",
    genero: "Battle Royale",
    anio: 2017,
    descripcion: "Fortnite es un juego de acción en el que 100 jugadores se enfrentan entre sí en una isla hasta que solo quede uno en pie. También incluye modos cooperativos y creativos. Su versión más popular es Fortnite: Battle Royale donde los jugadores luchan en un mapa que se reduce con el tiempo, obligándolos a enfrentarse. El juego es conocido por su construcción de estructuras, eventos en vivo y colaboraciones con otras franquicias. Fortnite ha revolucionado el género Battle Royale con su jugabilidad dinámica y constante actualización de contenido.",
    portada: "img/fortnite.jpg",
    videoId: "P2JQwk9ocXA",
    descargaUrl: "https://www.epicgames.com/fortnite"
  },
  "God of War": {
    titulo: "God of War",
    desarrollador: "Santa Monica Studio",
    genero: "Acción, Aventura",
    anio: 2018,
    descripcion: " es una saga de acción y aventura que sigue la historia de Kratos, un guerrero espartano que lucha contra dioses y criaturas mitológicas. La serie es conocida por su jugabilidad intensa, narrativa profunda y gráficos impresionantes. Kratos, el protagonista, busca venganza contra Los dioses del Olimpo y enfrenta a diversas criaturas mitológicas a lo largo de su viaje. La saga ha evolucionado desde sus raíces en la mitoligía griega hasta adentrarse en la mitología nórdica, ofreviendo una experiencia rica en historia y acción. La saga se divide en dos grandes etapas: Etapa 1: Mitología Griega (2005–2013). Etapa 2: Mitología Nórdica (2018–presente).",
    portada: "img/godofwar.jpg",
    videoId: "F3jePdO9_jc",
    descargaUrl: "https://www.playstation.com/god-of-war"
  },
  "Doom": {
    titulo: "Doom",
    desarrollador: "id Software",
    genero: "FPS, Acción",
    anio: 2016,
    descripcion: "DOOM es una saga de videojuegos de disparos en primera persona donde controlas a un marine (conocido como el Doom Slayer en los juegos modernos) que lucha contra hordas de demonios del infierno, generalmente en bases científicas en Marte o directamente en el infierno. La serie es conocida por su jugabilidad rápida, acción intensa y gráficos innovadores para su época. El primer juego, lanzado en 1993, estableció las bases del género FPS y ha influido en muchos juegos posteriores. Los juegos modernos, como DOOM (2016) y DOOM Eternal (2020), han revitalizado la franquicia con gráficos actualizados, mecánicas de juego fluidas y una narrativa más profunda.",
    portada: "img/doom.jpg",
    videoId: "4tk8lkmYGWQ",
    descargaUrl: "https://www.doom.com"
  },
  "The Legend of Zelda": {
    titulo: "The Legend of Zelda",
    desarrollador: "Nintendo",
    genero: "Aventura, RPG",
    anio: 2017,
    descripcion: "Un viaje épico por Hyrule lleno de misterios y combates. Controla a Link para rescatar a la Princesa Zelda y derrotar a Ganon en un mundo abierto lleno de exploración y acertijos que desafían la mente.",
    portada: "img/zelda.jpg",
    videoId: "uHGShqcAHlQ",
    descargaUrl: "https://www.zelda.com"
  },
  "StarCraft": {
    titulo: "StarCraft",
    desarrollador: "Blizzard",
    genero: "Estrategia en tiempo real",
    anio: 1998,
    descripcion: "Controla Terran, Zerg o Protoss en batallas galácticas estratégicas. Cada raza tiene habilidades únicas y estilos de juego distintos, lo que permite una experiencia de juego diversa y competitiva. StarCraft es conocido por su profundidad táctica, equilibrio entre razas y su influencia en la escena de los eSports.",
    portada: "img/starcraft.jpg",
    videoId: "_qnzJl8pdRM",
    descargaUrl: "https://starcraft.com"
  },
  "Civilization VI": {
    titulo: "Civilization VI",
    desarrollador: "Firaxis Games",
    genero: "Estrategia por turnos",
    anio: 2016,
    descripcion: "Construye un imperio que resista la prueba del tiempo desde la antigüedad hasta la era moderna. Explora, expande, explota y extermina a tus rivales en un juego de estrategia por turnos donde cada decisión cuenta. Con civilizaciones únicas, líderes históricos y un mapa dinámico, Civilization VI ofrece una experiencia profunda y adictiva. Desarrolla tu civilización, investiga tecnologías, construye maravillas y participa en guerras diplomáticas o militares. Cada partida es única gracias a la generación aleatoria de mapas y la variedad de estrategias disponibles.",
    portada: "img/civ6.jpg",
    videoId: "5KdE0p2joJw",
    descargaUrl: "https://civilization.com"
  },
  "The Witcher 3": {
    titulo: "The Witcher 3",
    desarrollador: "CD Projekt Red",
    genero: "RPG de acción",
    anio: 2015,
    descripcion: "La historia épica de Geralt de Rivia en un mundo de fantasía oscura. Explora un vasto mundo abierto lleno de misiones, monstruos y decisiones que afectan el destino del reino. Con gráficos impresionantes, una narrativa profunda y un sistema de combate dinámico, The Witcher 3 es considerado uno de los mejores RPGs de todos los tiempos. Enfréntate a criaturas míticas, toma decisiones morales complejas y descubre secretos ocultos en un mundo rico en historia y cultura fantástica. Con expansiones que añaden aún más contenido, The Witcher 3 ofrece cientos de horas de juego.",
    portada: "img/witcher.jpg",
    videoId: "XHrskkHf958",
    descargaUrl: "https://thewitcher.com"
  },
  "Elden Ring": {
    titulo: "Elden Ring",
    desarrollador: "FromSoftware",
    genero: "RPG de acción",
    anio: 2022,
    descripcion: "Un vasto mundo abierto lleno de desafíos y misterios oscuros. Explora las Tierras Intermedias, lucha contra jefes épicos y descubre la historia detrás del Elden Ring. Con un sistema de combate profundo, personalización de personajes y una narrativa rica, Elden Ring ofrece una experiencia inmersiva y desafiante. Los jugadores pueden elegir entre diferentes clases, habilidades y armas para adaptarse a su estilo de juego. La colaboración con George R.R. Martin ha añadido una capa adicional de profundidad a la historia y el mundo del juego que invita a la exploración y el descubrimiento.",
    portada: "img/eldenring.jpg",
    videoId: "E3Huy2cdih0",
    descargaUrl: "https://www.eldenring.com"
  },
  "Roblox": {
    titulo: "Roblox",
    desarrollador: "Roblox Corporation",
    genero: "Sandbox, Multijugador, Creativo",
    anio: 2006,
    descripcion: "Plataforma donde los usuarios crean y juegan juegos creados por la comunidad. Ideal para desarrolladores jóvenes y creadores de experiencias virtuales diversas. Roblox permite a los jugadores diseñar sus propios mundos, juegos y experiencias utilizando el motor de creación Roblox Studio. Con millones de juegos disponibles, desde simuladores hasta aventuras épicas, la plataforma fomenta la creatividad y la colaboración entre usuarios. Además, cuenta con un sistema de economía virtual donde los jugadores pueden comprar y vender artículos personalizados. Roblox ha crecido enormemente en popularidad, especialmente entre los jóvenes, y ofrece eventos en vivo, actualizaciones constantes y una comunidad activa. ",
    portada: "img/roblox.jpg",
    videoId: "sme76WoJ_-U",
    descargaUrl: "https://www.roblox.com"
  },
  "Counter-Strike 2": {
    titulo: "Counter-Strike 2",
    desarrollador: "Valve",
    genero: "FPS, Estrategia",
    anio: 2023,
    descripcion: "El clásico shooter táctico actualizado con gráficos de última generación, nueva motor gráfico y jugabilidad mejorada. Ideal para partidas competitivas 5v5. Counter-Strike 2 ofrece mapas rediseñados, nuevas mecánicas de juego y una experiencia más fluida. Los jugadores pueden elegir entre diferentes modos de juego, como desactivación de bombas, rescate de rehenes y combate a muerte. Con una comunidad activa y un sistema de matchmaking mejorado, Counter-Strike 2 sigue siendo uno de los pilares del género FPS competitivo y es ampliamente jugado en torneos profesionales. La jugabilidad táctica, la comunicación en equipo y la precisión son clave para el éxito en este juego.",
    portada: "img/counter-strike.jpg",
    videoId: "c80dVYcL69E",
    descargaUrl: "https://store.steampowered.com/app/730/CounterStrike_2/"
  },
  "League of Legends": {
    titulo: "League of Legends",
    desarrollador: "Riot Games",
    genero: "MOBA",
    anio: 2009,
    descripcion: "Juego multijugador online donde dos equipos de 5 campeones luchan por destruir la base enemiga. Uno de los juegos más populares del mundo con una escena competitiva masiva. League of Legends combina estrategia, habilidad y trabajo en equipo. Cada jugador elige un campeón con habilidades únicas y se enfrenta a otros jugadores en un mapa simétrico. El juego incluye modos casuales y competitivos, así como eventos especiales y actualizaciones regulares que introducen nuevos campeones y cambios en el equilibrio del juego. Con una rica historia y lore detrás de cada campeón, League of Legends ofrece una experiencia inmersiva tanto para jugadores casuales como para profesionales.",
    portada: "img/league-of-legends.jpg",
    videoId: "ZHhqwBwmRkI",
    descargaUrl: "https://www.leagueoflegends.com"
  },
  "Marvel Rivals": {
    titulo: "Marvel Rivals",
    desarrollador: "NetEase Games",
    genero: "Shooter, Multijugador",
    anio: 2024,
    descripcion: "Un shooter 6v6 con personajes de Marvel como Iron Man, Hulk y Spider-Man. Combina acción, estrategia y combates épicos entre héroes y villanos del universo Marvel. Los jugadores pueden elegir entre una variedad de héroes y villanos, cada uno con habilidades únicas y estilos de juego. Marvel Rivals ofrece mapas icónicos del universo Marvel y modos de juego que fomentan la cooperación y la competencia. Con eventos especiales, actualizaciones regulares y una comunidad activa, el juego busca capturar la esencia de los cómics y películas de Marvel en una experiencia multijugador dinámica y emocionante.",
    portada: "img/marvel-rivals.jpg",
    videoId: "-b0veB7q9P4",
    descargaUrl: "https://marvelrivals.com"
  },
  "Monster Hunter Wilds": {
    titulo: "Monster Hunter Wilds",
    desarrollador: "Capcom",
    genero: "Acción, Caza",
    anio: 2025,
    descripcion: "La próxima entrega de la saga Monster Hunter. Explora mundos vastos, caza bestias gigantes y únete a otros cazadores en una nueva aventura épica con gráficos impresionantes y mecánicas de juego mejoradas. Monster Hunter Wilds promete una experiencia inmersiva con un mundo abierto lleno de criaturas únicas, misiones desafiantes y un sistema de caza más profundo. Los jugadores podrán personalizar sus cazadores, crear armas y armaduras a partir de las bestias cazadas, y participar en eventos cooperativos con amigos. Con un enfoque en la exploración y la supervivencia, este juego busca llevar la franquicia a nuevas alturas.",
    portada: "img/monster-hunter.jpg",
    videoId: "a_wNFT4j6qI",
    descargaUrl: "https://www.monsterhunter.com/wilds/"
  },
  "Old School RuneScape": {
    titulo: "Old School RuneScape",
    desarrollador: "Jagex",
    genero: "MMORPG",
    anio: 2013,
    descripcion: "Una versión clásica del famoso MMO con estilo retro. Perfecto para jugadores nostálgicos que aman el mundo abierto, misiones y combate por turnos en un entorno de fantasía medieval. Old School RuneScape ofrece una experiencia auténtica de la era dorada de los MMORPGs, con gráficos pixelados y mecánicas de juego tradicionales. Los jugadores pueden explorar un vasto mundo, completar misiones, luchar contra monstruos y participar en actividades sociales como el comercio y la construcción de clanes. Con actualizaciones regulares basadas en la retroalimentación de la comunidad, el juego mantiene su relevancia y atractivo para nuevos y veteranos jugadores.",
    portada: "img/osrs.jpg",
    videoId: "kH7LcWKtQb8",
    descargaUrl: "https://oldschool.runescape.com"
  },
  "Battlefield 6": {
    titulo: "Battlefield 6",
    desarrollador: "EA DICE",
    genero: "FPS, Multijugador",
    anio: 2024,
    descripcion: "Regresa la saga con grandes batallas, destrucción masiva, vehículos y combates en escenarios dinámicos. Disponible en consolas y PC con gráficos de última generación. Battlefield 6 ofrece mapas expansivos, modos de juego variados y una jugabilidad táctica que permite a los jugadores personalizar sus clases y estrategias. Con un enfoque en la destrucción del entorno y la cooperación entre equipos, el juego busca ofrecer una experiencia épica en el campo de batalla. Los jugadores pueden participar en guerras a gran escala, utilizar vehículos terrestres, aéreos y navales, y experimentar eventos dinámicos que cambian el curso de la batalla en tiempo real.",
    portada: "img/battlefield.jpg",
    videoId: "wFGEMfyAQtI",
    descargaUrl: "https://www.ea.com/games/battlefield"
  },
  "Honor of Kings": {
    titulo: "Honor of Kings",
    desarrollador: "TiMi Studio (Tencent)",
    genero: "MOBA",
    anio: 2015,
    descripcion: "Uno de los juegos móviles más jugados del mundo. Partidas rápidas 5v5 con héroes únicos, estrategia y habilidad. Muy popular en Asia con una gran base de jugadores. Honor of Kings combina elementos de estrategia y acción en tiempo real, permitiendo a los jugadores elegir entre una amplia variedad de héroes con habilidades únicas. Las partidas suelen durar entre 10 y 20 minutos, lo que las hace ideales para sesiones de juego rápidas. Con eventos regulares, actualizaciones de contenido y una comunidad activa, el juego sigue creciendo en popularidad y se ha expandido a mercados internacionales con versiones adaptadas a diferentes regiones. Además, cuenta con un sistema de clasificación y recompensas que motiva a los jugadores a mejorar sus habilidades y competir en torneos.",
    portada: "img/honor-of-kings.jpg",
    videoId: "1uRhM96nDYI",
    descargaUrl: "https://www.honorofkings.com"
  },
  "Free Fire": {
    titulo: "Free Fire",
    desarrollador: "Garena",
    genero: "Battle Royale, Móvil",
    anio: 2017,
    descripcion: "Batalla real para móviles con partidas rápidas de 10 minutos. 50 jugadores, supervivencia, armas y personalización de personajes en un mapa dinámico. Free Fire es conocido por su jugabilidad rápida y accesible, ideal para sesiones cortas de juego. Los jugadores pueden elegir entre una variedad de personajes, cada uno con habilidades únicas, y personalizar sus armas y equipamiento. Con eventos regulares, modos de juego variados y una comunidad activa, Free Fire ha mantenido su popularidad en el mercado de juegos móviles. Además, cuenta con colaboraciones con franquicias populares y eventos especiales que ofrecen recompensas exclusivas a los jugadores y mantienen el interés en el juego a lo largo del tiempo y las actualizaciones constantes.",
    portada: "img/free-fire.jpg",
    videoId: "vWycOJfiHY4",
    descargaUrl: "https://freefiremobile.com"
  },
  "Call of Duty: Warzone Mobile": {
    titulo: "Call of Duty: Warzone Mobile",
    desarrollador: "Activision",
    genero: "Battle Royale, Móvil",
    anio: 2024,
    descripcion: "La experiencia Warzone ahora en móviles. Combate intenso, mapa completo, armas icónicas y conexión con versiones de consola y PC. Warzone Mobile ofrece una jugabilidad fluida y optimizada para dispositivos móviles, permitiendo a los jugadores disfrutar de la acción de Call of Duty en cualquier lugar. Con modos de juego clásicos como Battle Royale y Plunder, los jugadores pueden formar equipos, personalizar sus loadouts y enfrentarse a otros jugadores en intensas batallas. Además, el juego incluye eventos especiales, desafíos diarios y una amplia variedad de armas y equipamiento para mantener la experiencia fresca y emocionante. La integración con otras plataformas permite a los jugadores sincronizar su progreso y desbloquear contenido exclusivo.",
    portada: "img/warzone-mobile.jpg",
    videoId: "eBYXHsbeYKU",
    descargaUrl: "https://www.callofduty.com/mobile"
  },
  "Genshin Impact": {
    titulo: "Genshin Impact",
    desarrollador: "miHoYo",
    genero: "RPG, Acción",
    anio: 2020,
    descripcion: "Un mundo abierto de fantasía con elementos anime. Explora, resuelve puzles, combate con personajes elementales y juega en múltiples plataformas con amigos. Genshin Impact ofrece una experiencia inmersiva con un vasto mundo lleno de misiones, personajes únicos y un sistema de combate basado en elementos. Los jugadores pueden explorar Teyvat, recolectar recursos, completar misiones y participar en eventos especiales. Con actualizaciones regulares que añaden nuevos personajes, regiones y contenido, el juego mantiene su frescura y atractivo. Además, cuenta con un sistema de gacha para obtener nuevos personajes y armas, lo que añade un elemento de sorpresa y emoción a la experiencia de juego y fomenta la exploración y el descubrimiento de nuevos contenidos. La jugabilidad cooperativa permite a los jugadores unirse con amigos para explorar juntos y enfrentar desafíos más difíciles.",
    portada: "img/genshin-impact.jpg",
    videoId: "jw0-1iwj8uM",
    descargaUrl: "https://genshin.hoyoverse.com"
  },
  "Pokémon GO": {
    titulo: "Pokémon GO",
    desarrollador: "Niantic",
    genero: "Realidad aumentada, Móvil",
    anio: 2016,
    descripcion: "Captura Pokémon en el mundo real usando tu celular. Camina, explora ciudades y lucha en gimnasios. Perfecto para fans de Pokémon y exploradores urbanos. Pokémon GO combina la nostalgia de la franquicia con la innovación de la realidad aumentada, permitiendo a los jugadores capturar Pokémon en ubicaciones del mundo real. Con eventos especiales, incursiones y batallas entre jugadores, el juego mantiene una comunidad activa y comprometida. Los jugadores pueden unirse a equipos, participar en eventos comunitarios y explorar nuevas áreas para encontrar Pokémon raros. Además, el juego ha evolucionado con actualizaciones que añaden nuevas mecánicas, Pokémon y características sociales, manteniendo su relevancia y atractivo a lo largo del tiempo.",
    portada: "img/pokemon-go.jpg",
    videoId: "2sj2iQyBTQs",
    descargaUrl: "https://pokemongo.com"
  },
  "Final Fantasy VII Remake": {
    titulo: "Final Fantasy VII Remake",
    desarrollador: "Square Enix",
    genero: "RPG, Acción",
    anio: 2020,
    descripcion: "Una remasterización completa del clásico RPG de 1997, con gráficos modernos, combate en tiempo real mejorado y una historia profundamente expandida. Sigue a Cloud Strife y su lucha contra la megacorporación Shinra en la ciudad de Midgar. El remake ofrece una experiencia más profunda y cinematográfica, con personajes desarrollados y un mundo vibrante lleno de detalles. Los jugadores pueden explorar la ciudad de Midgar, participar en combates estratégicos y descubrir secretos ocultos. Con un sistema de combate dinámico que combina acción en tiempo real con elementos tácticos, el juego ofrece una jugabilidad fresca y emocionante. Además, cuenta con una banda sonora reimaginada y gráficos impresionantes que hacen justicia al legado del juego original.",
    portada: "img/final-fantasy7-remake.jpg",
    videoId: "sz9QWTcbXYE",
    descargaUrl: "https://www.finalfantasyvii.com/remake/"
  },
  "Clash Royale": {
    titulo: "Clash Royale",
    desarrollador: "Supercell",
    genero: "Estrategia, Multijugador",
    anio: 2016,
    descripcion: "Un juego de batallas en tiempo real donde construyes un mazo de tropas, hechizos y edificios para derribar las torres enemigas. Combina elementos de juegos de cartas y estrategia en partidas rápidas de 3 minutos. Clash Royale ofrece una experiencia competitiva y estratégica, donde los jugadores pueden personalizar sus mazos y enfrentarse a otros en tiempo real. Con una amplia variedad de cartas que representan tropas, hechizos y edificios, cada partida es única y requiere tácticas adaptativas. El juego incluye eventos especiales, torneos y un sistema de ligas que permite a los jugadores escalar en clasificación. Además, la comunidad activa crea contenido y estrategias que enriquecen la experiencia de juego. Con actualizaciones regulares que añaden nuevas cartas y mecánicas, Clash Royale sigue siendo uno de los juegos móviles más populares del mundo.",
    portada: "img/clash-royale.jpg",
    videoId: "1RC1yxqTTd8",
    descargaUrl: "https://clashroyale.com"
  },
  "Clash of Clans": {
    titulo: "Clash of Clans",
    desarrollador: "Supercell",
    genero: "Estrategia, Base Building",
    anio: 2012,
    descripcion: "Construye tu aldea, entrena tropas, forma clanes y ataca a otros jugadores en este icónico juego de estrategia móvil. Defiende tus recursos y escala en las ligas para convertirte en un líder legendario de clanes. Clash of Clans combina la construcción de bases con la estrategia en tiempo real, permitiendo a los jugadores personalizar sus aldeas y defenderse de ataques enemigos. Los jugadores pueden unirse a clanes, participar en guerras de clanes y colaborar con otros para mejorar sus defensas y atacar a oponentes. Con una amplia variedad de tropas, hechizos y edificios, cada jugador puede desarrollar su propio estilo de juego. Además, el juego incluye eventos especiales, desafíos y actualizaciones regulares que mantienen la experiencia fresca y emocionante. Con una comunidad activa y competitiva, Clash of Clans sigue siendo uno de los juegos móviles más influyentes y populares del mundo.",
    portada: "img/clash-of-clans.jpg",
    videoId: "XH3Xu1-cvII", 
    descargaUrl: "https://clashofclans.com"
  },
  "Age of Empires IV": {
    titulo: "Age of Empires IV",
    desarrollador: "Relic Entertainment, Xbox Game Studios",
    genero: "Estrategia en tiempo real (RTS)",
    anio: 2021,
    descripcion: "Regresa la legendaria saga de estrategia histórica con gráficos modernos y jugabilidad mejorada. Domina la Edad Media, construye imperios, comanda ejércitos y escribe tu propia historia en batallas épicas. Age of Empires IV ofrece una experiencia profunda y estratégica con civilizaciones únicas, cada una con sus propias unidades, tecnologías y estilos de juego. Los jugadores pueden participar en campañas históricas, batallas multijugador y desafíos personalizados. Con un enfoque en la construcción de bases, gestión de recursos y tácticas militares, el juego ofrece una jugabilidad rica y variada. Además, cuenta con gráficos impresionantes, animaciones fluidas y un sistema de inteligencia artificial mejorado que desafía a los jugadores en cada partida. Con actualizaciones regulares y una comunidad activa, Age of Empires IV sigue siendo un referente en el género RTS.",
    portada: "img/age-of-empires4.jpg",
    videoId: "5TnynE3PuDE",
    descargaUrl: "https://www.ageofempires.com/games/aoe4/"
  },
  "The Last of Us Part II": {
    titulo: "The Last of Us Part II",
    desarrollador: "Naughty Dog",
    genero: "Acción, Aventura, Drama",
    anio: 2020,
    descripcion: "Una historia intensa y emocional que sigue a Ellie en su búsqueda de venganza en un mundo postapocalíptico. Con combate realista, narrativa cinematográfica y personajes profundos, este juego redefine lo que puede ser un videojuego. The Last of Us Part II ofrece una experiencia inmersiva con gráficos impresionantes, mecánicas de juego refinadas y una narrativa que aborda temas complejos como la venganza, el amor y la pérdida. Los jugadores controlan a Ellie mientras navega por un mundo devastado lleno de peligros, tanto humanos como infectados. Con un enfoque en la exploración, el sigilo y el combate, el juego desafía a los jugadores a tomar decisiones difíciles que afectan la historia y los personajes. La banda sonora emotiva y las actuaciones de voz excepcionales añaden profundidad a la experiencia, convirtiéndolo en uno de los juegos más aclamados de la última década.",
    portada: "img/the-last-of-us2.jpg",
    videoId: "JdE9U9WW_HM",
    descargaUrl: "https://www.thelastofus.playstation.com"
  },
  "Super Mario Odyssey": {
    titulo: "Super Mario Odyssey",
    desarrollador: "Nintendo",
    genero: "Aventura, Plataformas",
    anio: 2017,
    descripcion: "Mario viaja por múltiples reinos en su sombrero volador, Cappy, para rescatar a la Princesa Peach. Con mecánicas innovadoras, coleccionables, y mundos llenos de secretos, es uno de los mejores juegos de plataformas de la historia moderna. Super Mario Odyssey ofrece una jugabilidad fluida y creativa, permitiendo a los jugadores explorar reinos vibrantes y únicos llenos de desafíos y sorpresas. Con la capacidad de capturar enemigos y objetos usando el sombrero Cappy, los jugadores pueden experimentar diferentes habilidades y mecánicas de juego. El juego incluye una amplia variedad de coleccionables, como lunas y monedas, que fomentan la exploración y el descubrimiento. Con gráficos coloridos, música pegajosa y un diseño de niveles ingenioso, Super Mario Odyssey es un homenaje a la rica historia de Mario mientras introduce nuevas ideas y mecánicas que revitalizan la franquicia.",
    portada: "img/super-mario-odyssey.jpg",
    videoId: "5kcdRBHM7kM",
    descargaUrl: "https://www.nintendo.com/games/detail/super-mario-odyssey-switch/"
  },
  "Super Mario Maker 2": {
    titulo: "Super Mario Maker 2",
    desarrollador: "Nintendo",
    genero: "Plataformas, Creativo",
    anio: 2019,
    descripcion: "Una herramienta poderosa que te permite crear, jugar y compartir tus propios niveles de Mario. Con nuevos elementos, temas y modo historia, es ideal para fans de la creatividad y los desafíos clásicos de Mario. Super Mario Maker 2 expande las posibilidades de creación con una amplia variedad de bloques, enemigos y mecánicas de juego. Los jugadores pueden diseñar niveles únicos y desafiantes, compartirlos con la comunidad y jugar en los niveles creados por otros. Con un modo historia que ofrece una experiencia de juego tradicional, el juego también incluye un modo multijugador cooperativo y competitivo. La interfaz intuitiva permite a los jugadores de todas las edades crear y experimentar con sus propios diseños, fomentando la creatividad y la innovación en el mundo de Mario. Con actualizaciones regulares que añaden nuevos elementos y características, Super Mario Maker 2 sigue siendo un favorito entre los fans de la franquicia.",
    portada: "img/super-mario-maker2.jpg",
    videoId: "AjJWzJC8Kfk",
    descargaUrl: "https://www.nintendo.com/games/detail/super-mario-maker-2-switch/"
  },
  "Terraria": {
    titulo: "Terraria",
    desarrollador: "Re-Logic",
    genero: "Aventura, Sandbox, Acción",
    anio: 2011,
    descripcion: "Un mundo 2D generado proceduralmente lleno de minas, monstruos, jefes y tesoros. Combina elementos de exploración, construcción y combate. Con más de 400 enemigos y 30 jefes, ofrece cientos de horas de juego y exploración. Terraria permite a los jugadores construir, explorar y luchar en un mundo vibrante lleno de sorpresas. Con una amplia variedad de armas, armaduras y herramientas, los jugadores pueden personalizar su experiencia y enfrentarse a desafíos únicos. El juego incluye biomas diversos, mazmorras, eventos especiales y un sistema de progresión que mantiene el interés a lo largo del tiempo. Además, la comunidad activa crea contenido adicional, mods y guías que enriquecen la experiencia de juego. Con actualizaciones regulares que añaden nuevos elementos, enemigos y mecánicas, Terraria sigue siendo un favorito entre los fans de los juegos de sandbox y aventura 2D con un enfoque en la creatividad y la exploración.",
    portada: "img/terraria.jpg",
    videoId: "6nUvWkD8rAE",
    descargaUrl: "https://terraria.org"
  }
};

// Búsqueda
function buscarJuego() {
  const nombre = document.getElementById("buscador").value.trim();
  if (juegos[nombre]) {
    localStorage.setItem("juegoActual", JSON.stringify(juegos[nombre]));
    agregarAGaleria(nombre);
    window.location.href = "juego-detalle.html";
  } else {
    alert(`Juego no encontrado. Juegos disponibles: ${Object.keys(juegos).join(", ")}`);
  }
}

// Ir a detalle desde catálogo
function irADetalle(nombre) {
  if (juegos[nombre]) {
    localStorage.setItem("juegoActual", JSON.stringify(juegos[nombre]));
    agregarAGaleria(nombre);
    window.location.href = "juego-detalle.html";
  } else {
    alert("Juego no encontrado.");
  }
}

// Cargar detalles del juego
function cargarDetalle() {
  const juego = JSON.parse(localStorage.getItem("juegoActual"));
  if (juego) {
    document.getElementById("titulo").textContent = juego.titulo;
    document.getElementById("desarrollador").textContent = juego.desarrollador;
    document.getElementById("genero").textContent = juego.genero;
    document.getElementById("anio").textContent = juego.anio;
    document.getElementById("descripcion").textContent = juego.descripcion;
    document.getElementById("portada").src = juego.portada;
  } else {
    alert("No se encontró información del juego.");
    window.location.href = "index.html";
  }
}

// Cargar video y descarga
function cargarVideoYDescarga() {
  const juego = JSON.parse(localStorage.getItem("juegoActual"));
  if (juego) {
    document.getElementById("titulo-video").textContent = `${juego.titulo} - Gameplay`;
    document.getElementById("video-frame").src = `https://www.youtube.com/embed/${juego.videoId}`;
    document.getElementById("enlace-descarga").href = juego.descargaUrl;
  } else {
    alert("No se encontró el juego.");
    window.location.href = "index.html";
  }
}

// === GALERÍA ===

function agregarAGaleria(nombre) {
  // Obtener la lista actual o crear una vacía
  let galeria = JSON.parse(localStorage.getItem("galeria")) || [];
  
  // Si no está, lo agrega
  if (!galeria.includes(nombre)) {
    galeria.push(nombre);
    localStorage.setItem("galeria", JSON.stringify(galeria));
  }
}

// Carga la galería
function cargarGaleria() {
  const galeria = JSON.parse(localStorage.getItem("galeria")) || [];
  const contenedor = document.getElementById("galeria-contenido");

  // Limpiar contenedor
  contenedor.innerHTML = "";

  if (galeria.length === 0) {
    contenedor.innerHTML = "<p>No has visto ningún juego aún.</p>";
  } else {
    galeria.forEach(nombre => {
      const juego = juegos[nombre]; 
      if (juego) {
        const div = document.createElement("div");
        div.className = "galeria-item";
        div.onclick = () => {
          localStorage.setItem("juegoActual", JSON.stringify(juego));
          window.location.href = "juego-detalle.html";
        };

        // Imagen
        const img = document.createElement("img");
        img.src = juego.portada;
        img.alt = nombre;
        img.style.width = "130px";
        img.style.borderRadius = "12px";
        img.style.border = "3px solid #00c9ff";

        // Nombre
        const p = document.createElement("p");
        p.textContent = nombre;
        p.style.color = "#fff";
        p.style.fontSize = "1rem";
        p.style.marginTop = "0.5rem";
        p.style.fontWeight = "bold";
        p.style.textAlign = "center";

        // Agregar al contenedor
        div.appendChild(img);
        div.appendChild(p);
        contenedor.appendChild(div);
      }
    });
  }
}

// mini-galería en la página principal
function cargarGaleriaHome() {
  const galeria = JSON.parse(localStorage.getItem("galeria")) || [];
  const contenedor = document.getElementById("galeria-home");
  contenedor.innerHTML = ""; // Limpiar

  if (galeria.length === 0) {
    contenedor.innerHTML = "<p>Ninguno aún.</p>";
  } else {
    galeria.slice(0, 3).forEach(nombre => {
      const juego = juegos[nombre];
      if (juego) {
        const img = document.createElement("img");
        img.src = juego.portada;
        img.alt = nombre;
        img.style.width = "110px";
        img.style.borderRadius = "10px";
        img.style.border = "3px solid #ffec00";
        contenedor.appendChild(img);
      }
    });
  }
}

// Función para limpiar toda la galería
function limpiarGaleria() {
  // Pregunta de confirmación
  const confirmar = confirm("¿Estás seguro de que quieres borrar toda la galería?");
  
  if (confirmar) {
    // Elimina la galería del almacenamiento
    localStorage.removeItem("galeria");
    
    // Limpia el contenedor visual
    const contenedor = document.getElementById("galeria-contenido");
    if (contenedor) {
      contenedor.innerHTML = "<p>Galería vaciada. ¡Visita juegos para empezar de nuevo!</p>";
    }
    
    alert("✅ Galería eliminada con éxito.");
  }
}