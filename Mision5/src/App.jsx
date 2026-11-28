import { useState } from 'react'
import './App.css'

function Articulo({period, years}) {
  const base = `h-60 w-full rounded-xl border border-gray-200 shadow-md overflow-hidden bg-center bg-cover`;

  return (
    <article className={base}style={{backgroundImage: `linear-gradient(to bottom, transparent 50%, black), url('/src/assets/Periods/${period}.jpg')`}}>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2">{period}</h2>
        <p className="text-gray-600 mb-4">{years}</p>
      </div>
    </article>
  );
}

function modoOscuro() {
  document.documentElement.classList.toggle('dark')
}




function App() {
  const [count, setCount] = useState(0)


  const periodos = [
    {period: "Jomon", years: "14.000 BCE - 300 BCE"},
    {period: "Yayoi", years: "300 BCE - 300 CE"},
    {period: "Kofun", years: "300 - 538"},
    {period: "Asuka", years: "538 - 710"},
    {period: "Nara", years: "710 - 794"},
    {period: "Heian", years: "794 - 1185"},
    {period: "Kamakura", years: "1185 - 1333"},
    {period: "Muromachi", years: "1336 - 1573"},
    {period: "Momoyama", years: "1573 - 1603"},
    {period: "Edo", years: "1603 - 1868"},
    {period: "Meiji", years: "1868 - 1912"},
    {period: "Taisho", years: "1912 - 1926"},
    {period: "Showa", years: "1926 - 1989"},
    {period: "Heisei", years: "1989 - 2019"},
    {period: "Reiwa", years: "1573 - 1603"},
  ];


  return (
    <>
      <div className="min-h-screen bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">

        {/*Header*/}
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:bg-gray-950/90 dark:border-gray-800">

          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

            <a href="#" className="text-2xl font-bold tracking-wider">日本 <span className="text-red-600">Japan</span></a>

            <div className="hidden items-center gap-8 md:flex">
              <a href="#inicio" className="hover:text-red-600">Inicio</a>
              <a href="#periodos" className="hover:text-red-600">Periodos</a>
              <a href="#historia" className="hover:text-red-600">Historia</a>
            </div>

            <button onClick={modoOscuro} className="rounded-full bg-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-300dark:bg-gray-800 dark:hover:bg-gray-700">
              Modo
            </button>

          </nav>
        </header>
        
        {/*Hero*/}
        <section className="w-full  h-min-100 h-130 bg-no-repeat bg-cover bg-[url(/src/assets/light.jpg)] dark:bg-[url(/src/assets/dark.jpg)]">
          <div className="mx-auto w-full max-w-7xl py-24 text-white">

            <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-red-400">
              Historia y cultura japonesa
            </p>

            <h1 className="max-w-3xl text-2xl font-bold leading-tight sm:text-4xl lg:text-6xl">
              Toda la historia de Japón, desde el 14.000 BCE - Actualidad
            </h1>

            <a href="#periodos" className="mt-8 inline-block rounded-lg bg-red-600 px-8 py-4 font-bold text-white transitionhover:bg-red-700">
              Explorar periodos
            </a>
          </div>
        </section>  


        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-6">
          
          {periodos.map((item) => (<Articulo period={item.period} years={item.years}/>))}
        </div>
        
        {/*Footer*/}
        <footer className="bg-gray-950 px-6 py-10 text-white dark:bg-red-950 dark:text-black">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

          <div>
            <h2 className="text-xl font-bold">
              Japan Fundation 
            </h2>
          </div>
          <p className="text-sm text-gray-500">
            © 2026 Japan Fundation
          </p>

        </div>
      </footer>
      </div>
    </>
  )
}

export default App
