import { useState } from 'react'
import './App.css'

function Articulo({period, years}) {
  const base = `h-60 w-full rounded-xl border border-gray-200 shadow-md overflow-hidden bg-center bg-cover animate-fade-up`;

  return (
    <article className={base}style={{backgroundImage: `linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.9)), url('/src/assets/Periods/${period}.jpg')`}}>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2 text-white">
          {period}
        </h2>

        <p className="text-sm text-gray-200 mb-4">
          {years}
        </p>
      </div>
    </article>
  );
}

function modoOscuro() {
  document.documentElement.classList.toggle('dark')
}


function App() {
  const [menuAbierto, setMenuAbierto] = useState(false)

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
    {period: "Reiwa", years: "2019 - Actualidad"},
  ];


  return (
    <>
      <div className="min-h-screen bg-white text-gray-900 transition-colors dark:bg-fondoO dark:text-white font-main">

        {/*Header*/}
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:bg-oscuro dark:border-gray-800">

          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

            <a href="#" className="text-2xl font-bold tracking-wider">日本 <span className="text-red-600 font-japan">Japan</span></a>
            <button onClick={() => setMenuAbierto(!menuAbierto)} className="md:hidden text-2xl">
              {menuAbierto ? "✕" : "☰"}
            </button>

            <div className="hidden items-center gap-8 md:flex">
              <a href="#inicio" className="hover:text-red-600">Inicio</a>
              <a href="#periodos" className="hover:text-red-600">Periodos</a>
            </div>

            <button onClick={modoOscuro} className="rounded-full bg-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700">
              Modo
            </button>

          </nav>
          {menuAbierto && (
            <div className="absolute left-0 top-full flex w-full flex-col gap-4 bg-white p-6 shadow-md dark:bg-oscuro md:hidden">

              <a href="#inicio" onClick={() => setMenuAbierto(false)}>
                Inicio
              </a>

              <a href="#periodos" onClick={() => setMenuAbierto(false)}>
                Periodos
              </a>
            </div>
          )}
        </header>
        
        {/*Hero*/}
        <section id='inicio' className="flex w-full  min-h-[550px] h-130 px-6 bg-no-repeat bg-cover bg-[url(/src/assets/light.jpg)] dark:bg-[url(/src/assets/dark.jpg)]">
          <div className="flex mx-auto w-full max-w-7xl flex-col items-start py-20 text-white">
            <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-red-400">
              Historia y cultura japonesa
            </p>

            <h1 className="max-w-3xl text-2xl font-bold leading-tight sm:text-4xl lg:text-6xl">
              Toda la historia de Japón, desde el 14.000 BCE - Actualidad
            </h1>

            <a href="#periodos" className="mt-8 inline-block rounded-lg bg-red-600 px-8 py-4 font-bold text-white transition hover:bg-red-700">
              Explorar periodos
            </a>
          </div>
        </section>  


        <div id='periodos' className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-6">
          
          {periodos.map((item) => (<Articulo key={item.period} period={item.period} years={item.years}/>))}
        </div>
        
        {/*Footer*/}
        <footer className="bg-oscuro px-6 py-10 text-white dark:bg-fondoO dark:text-white">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

          <div>
            <h2 className="text-xl font-bold">
              Japan Fundation 
            </h2>
          </div>
          <p className="text-sm text-gray-400">
            © 2026 Japan Foundation
          </p>

        </div>
      </footer>
      </div>
    </>
  )
}

export default App
