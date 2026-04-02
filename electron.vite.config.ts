import { defineConfig } from 'electron-vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
    // 主进程配置
    main: {
        build: {
            outDir: 'dist/main',
        },
        resolve: {
            alias: {
                '@main': resolve('src/main')
            }
        }
    },

    // 预加载脚本配置
    preload: {
        build: {
            outDir: 'dist/preload',
            lib: {
                entry: resolve('src/preload/index.ts')
            }
        },
        resolve: {
            alias: {
                '@preload': resolve('src/preload')
            }
        }
    },

    // 渲染进程配置（Vue 应用）
    renderer: {
        root: 'src/renderer',
        publicDir: resolve('public'),
        build: {
            outDir: 'dist/renderer',
        },
        resolve: {
            alias: {
                '@': resolve('src/renderer/src'),
                '@renderer': resolve('src/renderer/src'),
            }
        },
        plugins: [vue()],
    }
})
