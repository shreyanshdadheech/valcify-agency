/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        unoptimized: true
    },
    trailingSlash: true, // Helps with some static export issues
};

export default nextConfig;