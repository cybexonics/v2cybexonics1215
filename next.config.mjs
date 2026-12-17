/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        const target = { source: "/:path*", destination: "https://www.cybexonics.com/:path*", permanent: true }
        return [
            { ...target, has: [{ type: "host", value: "cybexonics\\.com" }] },
            { ...target, has: [
                { type: "host", value: "www\\.cybexonics\\.com" },
                { type: "header", key: "x-forwarded-proto", value: "http" },
            ] },
        ]
    },
    output: 'standalone',
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    images: {
        unoptimized: true,
    },
}

export default nextConfig