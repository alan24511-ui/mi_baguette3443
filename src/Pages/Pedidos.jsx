import { useState } from "react"

const menu = [
  { nombre: "Hawaiano", precio: 75 },
  { nombre: "Choriqueso", precio: 80 },
  { nombre: "Salchicha", precio: 65 },
  { nombre: "Puntas de filete", precio: 115 },
  { nombre: "Especial", precio: 95 }
]

export default function Pedidos() {

  const [carrito, setCarrito] = useState([])
  const [mensaje, setMensaje] = useState(false)

  const agregar = (producto) => {
    setCarrito([...carrito, producto])
  }

  const total = carrito.reduce((acc, item) => acc + item.precio, 0)

  const enviarPedido = () => {
    if (carrito.length === 0) return

    setMensaje(true)
    setCarrito([])

    setTimeout(() => {
      setMensaje(false)
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-orange-50 p-8">

      <h1 className="text-4xl font-bold text-center text-orange-600 mb-10">
        Haz tu pedido
      </h1>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {/* MENU */}
        <div className="md:col-span-2">

          <h2 className="text-2xl font-bold mb-6 text-orange-600">
            Selecciona tus leños
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {menu.map((item, i) => (

              <div
                key={i}
                className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition"
              >

                <h3 className="text-xl font-bold text-orange-600">
                  {item.nombre}
                </h3>

                <p className="text-gray-600 mb-4">
                  Leño artesanal recién hecho
                </p>

                <div className="flex justify-between items-center">

                  <span className="text-lg font-semibold">
                    ${item.precio}
                  </span>

                  <button
                    onClick={() => agregar(item)}
                    className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
                  >
                    Agregar
                  </button>

                </div>

              </div>

            ))}

          </div>
        </div>

        {/* PEDIDO */}
        <div className="bg-white rounded-2xl shadow-xl p-6 h-fit">

          <h2 className="text-2xl font-bold text-orange-600 mb-4">
            Información del pedido
          </h2>

          {/* DATOS */}
          <div className="space-y-3 mb-6">

            <input
              placeholder="Quien recibe"
              className="border p-2 rounded-lg w-full"
            />

            <input
              placeholder="Número de teléfono"
              className="border p-2 rounded-lg w-full"
            />

            <input
              placeholder="Ubicación"
              className="border p-2 rounded-lg w-full"
            />

            <input
              placeholder="Dirección"
              className="border p-2 rounded-lg w-full"
            />

            <textarea
              placeholder="Notas"
              className="border p-2 rounded-lg w-full"
            />

          </div>

          {/* CARRITO */}
          <h3 className="font-bold mb-2">
            Tu pedido
          </h3>

          {carrito.length === 0 && (
            <p className="text-gray-500 text-sm">
              No has agregado leños
            </p>
          )}

          {carrito.map((item, i) => (
            <div
              key={i}
              className="flex justify-between border-b py-2"
            >
              <span>{item.nombre}</span>
              <span>${item.precio}</span>
            </div>
          ))}

          <div className="mt-4 font-bold text-lg">
            Total: ${total}
          </div>

          <button
            onClick={enviarPedido}
            className="w-full mt-6 bg-orange-600 text-white py-3 rounded-xl hover:bg-orange-700 transition"
          >
            Enviar pedido
          </button>

        </div>

      </div>

      {/* MENSAJE */}
      {mensaje && (

        <div className="fixed inset-0 flex items-center justify-center bg-black/40">

          <div className="bg-white p-10 rounded-2xl shadow-2xl text-center">

            <h2 className="text-3xl font-bold text-orange-600 mb-3">
              🔥 Pedido enviado
            </h2>

            <p className="text-gray-700">
              Tus leños van en camino
            </p>

          </div>

        </div>

      )}

    </div>
  )
}