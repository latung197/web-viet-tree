import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {buildSeoPages} from './scripts/seo-pages.mjs';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Chép src/assets vào dist để các đường dẫn ảnh dạng "/src/assets/images/..."
      // trong bài viết vẫn mở được sau khi dựng. Đừng bỏ.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Sinh trang tĩnh /bai-viet/<slug>/ và /huong-dan/<id>/ cùng sitemap.xml
      // để Google đọc được từng bài (xem scripts/seo-pages.mjs).
      {
        name: 'seo-static-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const result = buildSeoPages(__dirname, distDir);
          console.log(
            `Trang SEO: ${result.posts} bài viết, ${result.guides} hướng dẫn, sitemap ${result.urls} địa chỉ.`,
          );
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // Đặt DISABLE_HMR=true để tắt tự nạp lại và theo dõi tệp khi cần.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
