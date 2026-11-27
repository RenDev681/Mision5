import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <p class="text-gray-700">Texto gris oscuro</p>
      <div class="bg-emerald-500">Fondo esmeralda</div>
      <div class="border border-red-400">Borde rojo</div>

      <div class="bg-black/50"></div>
      <p class="text-blue-600/75">Semitransparente</p>

      <article class="bg-marca border border-radioTarjeta p-spacing color-white mb-spacing">Hola</article>




      <div>
        <article class="max-w-sm rounded-xl border border-gray-200 shadow-md overflow-hidde">
          <div class="p-6">
          <h2 class="text-xl font-bold mb-2">Título de la tarjeta</h2>
          <p class="text-gray-600 mb-4">Una breve descripción del contenido.</p>
          </div>
        </article>
      </div>
      

    </>
  )
}

export default App
