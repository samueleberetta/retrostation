/** @type {import('next').NextConfig} */
const nextConfig = {
  // Il sito non è più un e-commerce: le vecchie pagine rimandano alla home,
  // così chi ha un vecchio link (o un risultato di Google) non trova un 404.
  async redirects() {
    return [
      { source: "/catalogo", destination: "/#dove-trovarci", permanent: true },
      { source: "/prodotto/:slug*", destination: "/#dove-trovarci", permanent: true },
      { source: "/carrello", destination: "/#dove-trovarci", permanent: true },
      { source: "/checkout", destination: "/#dove-trovarci", permanent: true },
      { source: "/ordine-confermato", destination: "/", permanent: true },
      { source: "/admin", destination: "/", permanent: true },
      { source: "/admin/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
