import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <article class="bg-marca border border-radioTarjeta p-spacing color-white mb-spacing">Hola</article>




      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-6">
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidde bg-center bg-cover bg-[url(/src/assets/jomon.jpg)] ">
          <div class="p-6">
            <h2 class="text-xl font-bold mb-2">Jômon</h2>
            <p class="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
          </div>
        </article>
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidde bg-center bg-cover bg-[url(/src/assets/yayoi.jpg)] ">
          <div class="p-6">
            <h2 class="text-xl font-bold mb-2">Jômon</h2>
            <p class="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
          </div>
        </article>
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidden  bg-center bg-cover bg-[linear-gradient(to_bottom,transparent_50%,black),url(/src/assets/kofun.jpg)]">
          <div class="p-6">
            <h2 class="text-xl font-bold mb-2">Yayoi</h2>
            <p class="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
          </div>
        </article>
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidde bg-center bg-cover bg-[url(/src/assets/jomon.jpg)] ">
          <div class="p-6">
            <h2 class="text-xl font-bold mb-2">Kofun</h2>
            <p class="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
          </div>
        </article>
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidde bg-center bg-cover bg-[url(/src/assets/jomon.jpg)] ">
          <div class="p-6">
            <h2 class="text-xl font-bold mb-2">Asuka</h2>
            <p class="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
          </div>
        </article>
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidde bg-center bg-cover bg-[url(/src/assets/jomon.jpg)] ">
          <div class="p-6">
            <h2 class="text-xl font-bold mb-2">Nara</h2>
            <p class="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
          </div>
        </article>
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidde bg-center bg-cover bg-[url(/src/assets/jomon.jpg)] ">
          <div class="p-6">
            <h2 class="text-xl font-bold mb-2">Heian</h2>
            <p class="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
          </div>
        </article>
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidde bg-center bg-cover bg-[url(/src/assets/jomon.jpg)] ">
          <div class="p-6">
            <h2 class="text-xl font-bold mb-2">Kamakura</h2>
            <p class="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
          </div>
        </article>

      </div>
      

    </>
  )
}

export default App
