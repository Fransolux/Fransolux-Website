import { Roboto } from "next/font/google";
import "@/styles/globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const SITE_URL = "https://fransolux.com";
const SITE_TITLE = "Fransolux | Diseño y Desarrollo";
// Máximo ~155 caracteres: Google corta lo que pasa de ahí
const SITE_DESCRIPTION =
  "Fransolux es el espacio profesional de Franco Espinosa: sitios web, identidades visuales y piezas gráficas para comunicar lo que hace única a cada marca.";

// Datos estructurados (JSON-LD) para buscadores
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Fransolux",
      description: SITE_DESCRIPTION,
      inLanguage: "es-AR",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Franco Espinosa",
      alternateName: "Fransolux",
      url: SITE_URL,
      email: "fransolux@gmail.com",
      jobTitle: "Diseñador gráfico y desarrollador web",
      sameAs: [
        "https://www.linkedin.com/in/espinosa-franco/",
        "https://www.instagram.com/fransolux/",
        "https://www.tiktok.com/@fransolux",
      ],
    },
  ],
};

// Metadatos para buscadores y redes sociales
export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: SITE_TITLE,
    template: "%s | Fransolux",
  },

  description: SITE_DESCRIPTION,

  authors: [
    {
      name: "Franco Espinosa",
      url: SITE_URL,
    },
  ],

  creator: "Franco Espinosa",
  publisher: "Fransolux",

  robots: {
    index: true,
    follow: true,
  },

  // "./" = la URL de cada página (se resuelve contra metadataBase)
  alternates: {
    canonical: "./",
  },

  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "Fransolux",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon-96x96.png",
    apple: "/apple-icon.png",
  },
};

// Color de la barra del navegador en celular
export const viewport = {
  themeColor: "#f2f2f2",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={roboto.variable}>
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
