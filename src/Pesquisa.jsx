import { useForm } from "react-hook-form"
import './Pesquisa.css'
import Titulo from './components/Titulo'
import { useState } from "react"
import CardLivros from "./components/CardLivros"

function Pesquisa() {
  const { register, handleSubmit } = useForm()
  const [livros, setLivros] = useState([])

  async function pesquisaLivros(data) {
    try {
      const resposta = await fetch("http://localhost:3000/livros")
      if (!resposta.ok) throw new Error("Erro ao consultar os livros")
      const dados = await resposta.json()
      const dados2 = dados.filter(livro => (
        livro.titulo.toUpperCase().includes(data.pesquisa.toUpperCase()) ||
        livro.genero.toUpperCase().includes(data.pesquisa.toUpperCase())
      ))
      if (dados2.length == 0) {
        alert("Não há livros com a palavra-chave no título ou gênero")
      } else {
        setLivros(dados2)
      }
    } catch (erro) {
      console.log("Erro: ", erro.message)
    }
  }

  const listaLivros = livros.map(livro => (
    <CardLivros key={livro.id} livro={livro} />
  ))

  return (
    <>
      <Titulo />
      <h1 style={{ 'margin-top': 0 }}>Pesquisa de Livros</h1>
      <form className='form-pesquisa'
        onSubmit={handleSubmit(pesquisaLivros)}>
        <input type="text" className='campo-pesquisa' required
          placeholder="Palavra chave do título ou gênero"
          {...register("pesquisa")} />
        <input type="submit" value="Pesquisar"
          className='btn-pesquisa' />
      </form>

      <section className='cards'>
        {listaLivros}
      </section>

      <footer>
        <div className='contato'>
          <img className='logoins' src='/insta.png' alt='' />
          <a href='https://www.instagram.com/o_livro_da_bruxa?igsh=MWE5OGh1dmJhb2U1Mw==' target='_blank' rel='noopener noreferrer' className='logoins'>
            Contato Instagram
          </a>
          <p>Todos os direitos reservados Maiara T. S. 2025</p> 
        </div>
      </footer>
    </>
  )
}

export default Pesquisa
