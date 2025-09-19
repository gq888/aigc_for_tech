import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    // 设置base为相对路径，以便直接打开HTML文件时能正确加载资源
    base: './',
});
