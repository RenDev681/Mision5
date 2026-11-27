import { useState } from 'react'
import './App.css'

function Articulo(foto='Jomon', Period){
  const base = `h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidden  bg-center bg-cover bg-[linear-gradient(to_bottom,transparent_50%,black),url(/src/assets/Periods/${String(foto)}.jpg)]`
  console.log(foto);
  return(
    <article className={`${base}`}>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2">{Period}</h2>
        <p className="text-gray-600 mb-4">14.000 BCE - 300 BCE</p>
      </div>
    </article>
  )
}

function modoOscuro() {
document.documentElement.classList.toggle('dark')
}




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button class="modo" onClick={modoOscuro}>Modo</button>

      <div class="w-full h-50 bg-no-repeat bg-cover bg-[url(/src/assets/light.jpg)] dark:bg-[url(/src/assets/dark.jpg)]"></div>

      <Articulo foto="Asuka" Asuka></Articulo>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-6">
        <article class=" h-30 w-full rounded-xl border border-gray-200 shadow-md overflow-hidde bg-center bg-cover bg-[url(/src/assets/Periods/jomon.jpg)] ">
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
