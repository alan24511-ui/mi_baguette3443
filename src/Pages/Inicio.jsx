import HeroSlider from "../Componentes/HeroSlider"

export default function Inicio() {
  return (
    <div className="w-full">

      <HeroSlider />

      {/* Sección presentación */}
      <section className="bg-orange-50 py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-orange-600 mb-3">
              Masa Madre
            </h3>
            <p className="text-gray-600">
              Fermentación lenta que da sabor auténtico y textura perfecta.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-orange-600 mb-3">
              Ingredientes Premium
            </h3>
            <p className="text-gray-600">
              Seleccionamos ingredientes frescos para garantizar calidad.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-orange-600 mb-3">
              Crujiente de Autor
            </h3>
            <p className="text-gray-600">
              Recetas únicas que convierten cada leño en una experiencia.
            </p>
          </div>

        </div>
      </section>

      {/* sección llamada */}
      <section className="bg-orange-600 py-16 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">
          El sabor que estabas esperando
        </h2>

        <p className="mb-6 text-lg">
          Pide tus leños recién hechos y disfrútalos donde quieras.
        </p>

        <a
          href="/pedidos"
          className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
        >
          Ordenar ahora
        </a>
      </section>

    </div>
  )
}