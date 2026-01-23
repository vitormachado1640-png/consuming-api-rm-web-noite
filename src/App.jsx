
import s from './App.module.css'
import logo from '/rick-morty-title.jpg'
import { api } from './constants/baseUrl'
import { useEffect, useState } from 'react'
import { Card } from './components/card.jsx'



function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    api.get(`/character`).then((response) => {
      setData(response.data.results)
    }).catch((error) => {
      console.log("Erro ao carregar personagens", error)
    })
  }, [])

  return (
    <>
      <main>
        <img src={logo} alt="Logo" />
        <section>
          {data.map((item, index) => {
            return (
              <div key={index}>
                <Card imagem={item.image} nome={item.name}
                especie={item.species} />
              </div>
            )
          })}
        </section>
      </main>
      <div>

      </div>

    </>
  )
}

export default App
