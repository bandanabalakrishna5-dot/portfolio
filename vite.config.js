import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative asset URLs work on both a custom domain and a GitHub project page.
export default defineConfig({ base: './', plugins: [react()] })
