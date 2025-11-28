
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* Opciones de configuración aquí */
  typescript: {
    // Ignora errores de TypeScript durante el build para evitar que falle el despliegue por tipos
    ignoreBuildErrors: true,
  },
  eslint: {
    // Ignora errores de ESLint durante el build
    ignoreDuringBuilds: true,
  },
  images: {
    // Patrones para permitir imágenes de dominios externos
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co', // Imágenes de placeholder
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Imágenes de Unsplash
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos', // Imágenes aleatorias
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
