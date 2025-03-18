/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    trailingSlash: false,
    distDir: '.next',
    poweredByHeader: false,
};

export default nextConfig;