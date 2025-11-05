import react from '@vitejs/plugin-react-swc';
import { defineConfig, type PluginOption } from 'vite';

import tailwindcss from '@tailwindcss/vite';
import path from 'path'; //引入path用到了上面安装的@types/node

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss() as PluginOption],
  //路径别名配置如下
  resolve: {
    alias: {
      '@': path.resolve('./src') // 用@代替src
    }
  }
});