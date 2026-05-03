import { useEffect, useState } from "react"

const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor\nbeatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut\nad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem\nsed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
      image: "https://picsum.photos/500",
    },
  ],
}

export default function App() {
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(0)
  const [operator, setOperator] = useState("+")
  const [result, setResult] = useState("")
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (result !== "" && Number(result) % 10 === 0) {
      alert(`${result} kalo ini dibagi 10 abis ini`)
    }
  }, [result])

  useEffect(() => {
    if (clicks > 0 && clicks % 5 === 0) {
      alert(`Luh neken sebanyak ${clicks} kali`)
    }
  }, [clicks])

  const calculate = () => {
    const a = Number(left)
    const b = Number(right)

    if (operator === "+") {
      setResult(a + b)
    } else {
      setResult(a - b)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-md">
        <div className="text-2xl font-bold">Koecheng Gamers Ganteng Idaman</div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-blue-600">Rumah</a>
          <a href="#" className="hover:text-blue-600">Perofil</a>
          <a href="#" className="hover:text-blue-600">Kontak</a>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="mb-5 text-2xl font-bold">AKULAH KALKULATOR</h2>

            <div className="grid gap-4 sm:grid-cols-3">
              <input
                type="number"
                value={left}
                onChange={(e) => setLeft(e.target.value)}
                className="rounded-lg border px-4 py-3"
              />
              <select
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
                className="rounded-lg border px-4 py-3"
              >
                <option value="+">+</option>
                <option value="-">-</option>
              </select>
              <input
                type="number"
                value={right}
                onChange={(e) => setRight(e.target.value)}
                className="rounded-lg border px-4 py-3"
              />
            </div>

            <div className="mt-4 flex items-center gap-4">
              <button
                onClick={calculate}
                className="rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white hover:bg-blue-600"
              >
                =
              </button>
              <button
                onClick={() => {
                  setLeft(0)
                  setRight(0)
                  setOperator("+")
                  setResult("")
                }}
                className="rounded-lg bg-gray-200 px-5 py-3 font-semibold hover:bg-gray-300"
              >
                Reset
              </button>
            </div>

            <p className="mt-5 text-xl font-semibold">
              Jawapan : <span className="text-blue-600">{result}</span>
            </p>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="mb-5 text-2xl font-bold">Penekanan Tombolan</h2>
            <p className="mb-4 text-lg">Ditekan Penekanan Ketekanan : {clicks}</p>
            <button
              onClick={() => setClicks((prev) => prev + 1)}
              className="rounded-lg bg-green-500 px-5 py-3 font-semibold text-white hover:bg-green-600"
            >
              JOKOWI 3 PERIODE
            </button>
            <p className="mt-4 text-sm text-gray-600">
              Setiap 5 kali lu teken, Ijazah Asli Jokowi akan mu-.
            </p>
          </section>
        </div>

        <h1 className="mb-6 mt-12 text-3xl font-bold">Card Grid</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {response.results.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-lg">
              <img src={item.image} alt={item.title} className="h-56 w-full object-cover" />
              <div className="p-5">
                <h2 className="mb-3 text-xl font-semibold">{item.title}</h2>
                <p className="text-sm leading-6 text-gray-600">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}