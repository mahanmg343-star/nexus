import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base باید دقیقاً اسم ریپازیتوری گیت‌هاب شما باشد (بین دو اسلش)
// مثلاً اگر ریپازیتوری‌تان nexus3d است: base: '/nexus3d/'
export default defineConfig({
  plugins: [react()],
  base: 'https://github.com/mahanmg343-star/Nexus',
})
