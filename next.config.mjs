/** @type {import('next').NextConfig} */

const nextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./shared/ui/custom/image-loader.ts",
  },
}

export default nextConfig
