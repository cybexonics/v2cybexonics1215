/** @type {import('next').NextConfig} */
const nextConfig = {
    async headers() {
        if (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") return []
        return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
    },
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