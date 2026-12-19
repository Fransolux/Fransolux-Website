/**
 * Datos de los proyectos. El orden de la lista es el orden en el sitio.
 *
 * Cada proyecto: slug, cover, thumbnail, alt, featured y header.
 *
 * Las imágenes de la página NO se declaran acá: se leen solas de
 * public/projects/<slug>/ (también de sus subcarpetas), en orden alfabético
 * natural (01, 02, ... 10), y se acomodan en un bento según su proporción
 * (16:9, 4:5 o 1:1). Lo que empieza con "_" o "." se ignora.
 */
export const WorkList = [
  {
    slug: "grupo-esbego",
    cover: "/project-covers/cover-grupoesbego.webp",
    thumbnail: "/project-thumbnails/thumbnail-grupoesbego.webp",
    alt: "Portada de Grupo ESBEGO",
    featured: true,
    header: {
      content: {
        title: "Grupo ESBEGO S.A.",
        text: "Rediseño de identidad y desarrollo de una nueva presencia digital para una empresa dedicada al comercio exterior.",
        details: [
          "Grupo ESBEGO es un negocio de comercio exterior de La Plata. Para salir al mercado necesitaban una identidad que les permitiera reconocerse y un sitio web donde presentar lo que hacen.",
          "El punto de partida fue un isologotipo que habían generado con inteligencia artificial. Estaba muy cargado, lleno de accesorios y elementos innecesarios, así que lo primero fue simplificar: quedarme con lo esencial y descartar todo lo que no aportaba.",
          "El resultado es una 'e' minúscula, tomada de la inicial de la marca, con una flecha en cada extremo del trazo. Las dos flechas representan el corazón del comercio: dar y recibir. Con la identidad resuelta en un solo gesto, definimos los colores y la tipografía.",
          "Una vez aprobada la marca, diseñé y desarrollé el sitio web. Buscaban algo clásico y fácil de navegar, con una función clara: mostrar a qué se dedican y cómo contactarlos.",
          "Por último, diseñé las tarjetas personales de los socios, con el mismo criterio. Sobre un amplio espacio blanco, el isologotipo y los datos de cada persona van centrados en negro, y una banda inferior en el azul de la marca reúne los medios de contacto.",
          "También me encargué de la impresión, en papel ilustración mate de 300 g, para lograr un acabado profesional y duradero.",
        ],
      },

      info: {
        client: "Grupo ESBEGO S.A.",
        year: "2026",
        services: ["Sitio web", "Identidad visual", "Diseño gráfico"],
      },
    },
  },
  {
    slug: "aion",
    cover: "/project-covers/cover-aion.webp",
    thumbnail: "/project-thumbnails/thumbnail-aion.webp",
    alt: "Portada de AION",
    featured: true,
    header: {
      content: {
        title: "AION Studio",
        text: "Desarrollo de identidad visual y dirección de arte para un estudio creativo, junto con el diseño de piezas gráficas para su comunicación y presencia en redes sociales.",
        details: [
          "AION Studio es un negocio de Capital Federal que me contactó para desarrollar su marca. Ya tenían bastante definido lo que querían, así que el trabajo consistió en pulir esa base y convertirla en un sistema que funcionara en cualquier contexto.",
          "Lo primero fue ajustar el logo. La versión anterior era más robusta y tosca, y no estaba preparada para todos los tamaños y usos que una marca necesita, desde un favicon hasta una textura. Lo limpié y lo refiné para que se mantuviera claro y reconocible en cada aplicación.",
          "Sobre ese logo armé una identidad visual básica que define sus usos, los colores de la marca y la selección tipográfica.",
          "También diseñé un pack de iconos propio para representar distintas cosas que hacen, como tickets, edición de video o inicio. Está pensado para sus publicaciones en redes y para una plataforma que planean desarrollar a futuro. Además, diseñé algunos posteos para redes sociales.",
          "Por último, me encargaron las tarjetas de presentación, ya que no tenían un medio físico para contactarse con potenciales clientes. Presenté distintas propuestas y, con una de ellas aprobada, hice la diagramación y coordiné la impresión con una gráfica de Capital.",
          "Se imprimieron en papel ilustración brillante de 300 g: el gramaje asegura durabilidad y el brillo realza los azules y blancos del diseño.",
        ],
      },

      info: {
        client: "AION Studio",
        year: "2026",
        services: ["Identidad visual", "Diseño gráfico"],
      },
    },
  },
  {
    slug: "la-ola",
    cover: "/project-covers/cover-laola.webp",
    thumbnail: "/project-thumbnails/thumbnail-laola.webp",
    alt: "Portada de La Ola",
    featured: true,
    header: {
      content: {
        title: "La Ola",
        text: "Trabajo académico centrado en desarrollar la identidad visual de una marca, incluyendo el diseño del isologotipo, selección tipográfica, paleta de colores y distintas aplicaciones.",
        details: [
          "La Ola nació como un parcial de la facultad, con una consigna clara: diseñar una marca desde cero. El concepto elegido fue una cafetería cercana a la costa, y de ahí surgió el nombre.",
          "El logotipo toma su carácter del mar. Sus letras orgánicas y curvas, casi sin ángulos rectos, buscan transmitir el movimiento y la naturalidad del agua.",
          "El isotipo reúne los dos mundos de la marca: dentro de un cuadrado de esquinas redondeadas, la contraforma deja ver una taza de café flotando sobre una ola.",
          "El sistema se completó con la selección tipográfica y una paleta de cuatro colores propios, que le dan unidad a todas las piezas.",
          "Finalmente utilicé mockups, lo que me permitió visualizar distintas aplicaciones de forma ágil. También la llevé a posteos para redes sociales. Y diseñé tarjetas de la marca que, además de presentarse en mockups digitales, se imprimieron para comprobar cómo funcionaba el diseño fuera de la pantalla.",
        ],
      },

      info: {
        client: "Facultad",
        year: "2026",
        services: ["Diseño gráfico", "Identidad visual", "Logos", "Editorial"],
      },
    },
  },
  {
    slug: "maf",
    cover: "/project-covers/cover-maf.webp",
    thumbnail: "/project-thumbnails/thumbnail-maf.webp",
    alt: "Portada de MAF",
    featured: false,
    header: {
      content: {
        title: "Miguel Á. Francisco",
        text: "Diseño y desarrollo de un sitio web concebido como portfolio digital para un cineasta y escritor de La Plata, Argentina.",
        details: [
          "Miguel Á. Francisco es cineasta y escritor. Desde La Plata, me encargó el diseño y desarrollo de un sitio web que lleva su nombre y reúne su obra en un solo lugar.",
          "Buscaba un sitio sencillo, intuitivo y fácil de recorrer, con una estética marcada por la rectitud: algo sobrio y serio, con pocos colores.",
          "Por eso la paleta se limita a un blanco y un gris, permitiendo que el protagonismo quede en su trabajo.",
          "Para los títulos usé 'Playfair Display', una tipografía con carácter editorial, y para los textos 'Lato', una sans serif simple y cómoda de leer.",
          "El recorrido comienza con una portada y una breve biografía. Le siguen la filmografía, con sus trabajos audiovisuales, y la bibliografía, con todo lo que escribió. El sitio cierra con el proyecto que tiene actualmente en desarrollo y el pie de página.",
        ],
      },

      info: {
        client: "Miguel Á. Francisco",
        year: "2025",
        services: ["Sitio web", "Responsive"],
      },
    },
  },
  {
    slug: "social-media",
    cover: "/project-covers/cover-socialmedia.webp",
    thumbnail: "/project-thumbnails/thumbnail-socialmedia.webp",
    alt: "Portada de Social Media",
    featured: false,
    header: {
      content: {
        title: "Social media",
        text: "Selección de piezas para redes sociales: posts, carruseles y demás. Trabajos propios y de clientes, pensados para comunicar con claridad y sostener una identidad.",
        details: [
          "Esta es una recopilación de posteos para redes sociales con estilos muy distintos entre sí. Cada uno parte de lo que había que comunicar, y esa función es la que define el lenguaje visual.",
          "La selección busca mostrar mi capacidad de adaptarme a diferentes marcas, tonos y objetivos, sin quedarme en una sola estética.",
          "Esa versatilidad también está en las herramientas: hay piezas diseñadas en Figma, otras en Canva y otras en Photoshop, según lo que pedía cada caso.",
        ],
      },

      info: {
        year: "2026",
        services: ["Redes sociales", "Diseño gráfico"],
      },
    },
  },
];
