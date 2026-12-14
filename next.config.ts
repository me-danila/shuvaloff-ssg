import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { DEVELOPMENT_MEDIA_ORIGINS } from "./lib/developmentMedia";

const nextConfig: NextConfig = {
    ...(process.env.NODE_ENV === "development"
        ? {
              async rewrites() {
                  return [
                      {
                          source: "/module-price-load/cache/price.json",
                          destination:
                              "https://academia-shuvaloff.ru/module-price-load/cache/price.json",
                      },
                      ...Object.entries(DEVELOPMENT_MEDIA_ORIGINS).map(
                          ([key, origin]) => ({
                              source: `/__preview-media/${key}/:path*`,
                              destination: `${origin}/:path*`,
                          }),
                      ),
                  ];
              },
          }
        : { output: "export" }),
    pageExtensions: ["ts", "tsx", "mdx"],
    trailingSlash: true,
    transpilePackages: ["next-image-export-optimizer"],
    env: {
        nextImageExportOptimizer_exportFolderPath: "out",
        nextImageExportOptimizer_imageFolderPath: "public",
        nextImageExportOptimizer_remoteImagesFilename:
            "remoteOptimizedImages.cjs",
        nextImageExportOptimizer_remoteImageCacheTTL: "2592000",
        nextImageExportOptimizer_generateAndUseBlurImages: "false",
        nextImageExportOptimizer_quality: "85",
        nextImageExportOptimizer_storePicturesInWEBP: "true",
    },
    images: {
        loader: "custom",
        imageSizes: [64, 128, 256],
        deviceSizes: [640, 1200, 1920],
        remotePatterns: [
            {
                protocol: "https",
                hostname: "academia.spb.ru",
            },
            {
                protocol: "https",
                hostname: "static.academia.spb.ru",
            },
        ],
    },
};

const withMDX = createMDX({
    options: {
        // Строки, не импорты: Turbopack не принимает JS-функции плагинов
        remarkPlugins: ["remark-gfm"],
    },
});

export default withMDX(nextConfig);
