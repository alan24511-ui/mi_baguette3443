import { useState } from "react"

const menu = [
  { nombre: "Hawaiano", precio: 75 },
  { nombre: "Choriqueso", precio: 80 },
  { nombre: "Salchicha", precio: 65 },
  { nombre: "Puntas de filete", precio: 115 },
  { nombre: "Especial", precio: 95 }
]

export default function Pedidos() {

  const [producto, setProducto] = useState(menu[0])
  const [cantidad, setCantidad] = useState(1)
  const [carrito, setCarrito] = useState([])

  const agregar = () => {
    setCarrito([...carrito, { ...producto, cantidad }])
  }

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  )

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-4xl">

        <h1 className="text-3xl font-bold text-center text-orange-600 mb-8">
          Haz tu pedido
        </h1>

        {/* formulario */}
        <div className="grid md:grid-cols-2 gap-6">

          <input
            placeholder="Quien recibe"
            className="border p-3 rounded-lg"
          />

          <input
            placeholder="Número de teléfono"
            className="border p-3 rounded-lg"
          />

          <input
            placeholder="Ubicación"
            className="border p-3 rounded-lg"
          />

          <input
            placeholder="Dirección"
            className="border p-3 rounded-lg"
          />

        </div>

        <textarea
          placeholder="Notas"
          className="border p-3 rounded-lg w-full mt-6"
        />

        {/* selección */}
        <div className="mt-10">

          <h2 className="text-xl font-bold text-orange-600 mb-4">
            Selecciona tus leños
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <select
              onChange={(e) =>
                setProducto(menu.find(p => p.nombre === e.target.value))
              }
              className="border p-3 rounded-lg"
            >
              {menu.map(p => (
                <option key={p.nombre}>{p.nombre}</option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              value={cantidad}
              onChange={(e) => setCantidad(Number(e.target.value))}
              className="border p-3 rounded-lg"
            />

            <button
              onClick={agregar}
              className="bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
            >
              Agregar
            </button>

          </div>

        </div>

        {/* carrito */}
        <div className="mt-10">

          <h3 className="font-bold mb-3">
            Tus leños
          </h3>

          {carrito.map((item, i) => (
            <div key={i} className="flex justify-between border-b py-2">
              <span>{item.nombre} x{item.cantidad}</span>
              <span>${item.precio * item.cantidad}</span>
            </div>
          ))}

          <div className="text-right font-bold mt-4">
            Total: ${total}
          </div>

        </div>

        <button className="mt-8 w-full bg-orange-600 text-white py-4 rounded-xl text-lg hover:bg-orange-700 transition">
          Enviar pedido
        </button>

      </div>

    </div>
  )
}