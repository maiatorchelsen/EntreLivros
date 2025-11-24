import { useState, useEffect } from 'react'
import './App.css'
import Titulo from './components/Titulo'
import CardLivros from './components/CardLivros'

function App() {
  const [livros, setLivros] = useState([])

  useEffect(() =>{
    async function buscarLivros() {
      try{
        const resposta = await fetch('http://localhost:3000/livros')
        if(!resposta.ok) throw new Error("Erro ao buscar livros")
          const dados = await resposta.json()
        setLivros(dados.reverse())
}      catch(erro){
       console.log("Erro: ", erro.message)
      }
    }
    buscarLivros()
  }, [])

  const listaLivros = livros.map( livro =>(
    <CardLivros key={livro.id} livro={livro} setLivros={setLivros}/>
  ))
  return (
    <>
    <Titulo />
      <h1 style={{'margin-top': 0}}>Lista de Livros Cadastrados</h1>
      <section className='cards'>
        {listaLivros}
      </section>
   <footer>
      <div className='contato'> <img  className="logoins" src="/insta.png" alt="" />
      <a href="https://www.instagram.com/o_livro_da_bruxa?igsh=MWE5OGh1dmJhb2U1Mw==" target="_blank" rel="noopener noreferrer" className='logoins'>Contato Instagram</a>
      <p>Todos os direitos reservados Maiara T. S. 2025</p>
      </div>
    </footer>
    </>
  )
}

export default App
