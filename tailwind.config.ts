import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        'verde-militar': '#3A4D39',
        'azul-marino': '#1C2A39',
        'verde-oliva': '#6B8E23',
        'azul-profundo': '#0F1A24',
        'gris-militar': '#7D8A8F',
        'blanco-suave': '#F5F5F5',
      },
      fontFamily: {
        tactical: ['Rajdhani', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      }
    }
  }
}
