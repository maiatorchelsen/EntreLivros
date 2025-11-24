import {useForm} from 'react-hook-form'
import { useEffect } from 'react'
import Titulo from './components/Titulo'
import './Inclusao.css'

function Inclusao(){
    const { register, handleSubmit, setFocus, reset } = useForm()

    async function cadastrarLivros(data){
        const titulo = data.titulo
        const autor = data.autor
        const genero = data.genero
        const ano = data.ano
        const paginas = data.paginas
        const editora = data.editora
        const sinopse = data.sinopse
        const imagem = data.imagem

    try{
        const resposta = await fetch('http://localhost:3000/livros',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({titulo, autor, genero, ano, paginas, editora, sinopse, imagem,
              nomes:[], comentarios: [], notas: []
            })
        })
        if(!resposta.ok) throw new Error("Erro ao cadastrar livro")
            const novoLivro = await resposta.json()
          alert(`Livro ${novoLivro.titulo} cadastrado com sucesso!`)
    }  catch(erro){
        console.log(`Erro: ${erro.message}`)
    }
    reset()
    }
  useEffect(() => {
    setFocus('titulo')
  }, [])

   return (
    <>
      <Titulo />
      <div className='margem-esq'>
        <h1 style={{'margin-top': 0}}>Inclusão de Livros</h1>
        <form onSubmit={handleSubmit(cadastrarLivros)}>
          <p>
            <label htmlFor="titulo">Título do Livro:</label>
            <input type="text" id="titulo" required
              className='campos larguraG' 
              {...register("titulo")}/>
          </p>
          <div className='duas-colunas'>
            <p>
              <label htmlFor="genero">Gênero:</label>
              <input type="text" id="genero" required
                className='campos larguraM'
                {...register("genero")} />
            </p>
            <p>
              <label htmlFor="ano" className='margem-esq'>Ano de Publicação:</label>
              <input type="date" id="ano" required
                className='campos larguraP margem-esq' 
                {...register("ano")}/>
            </p>
          </div>
          <div className='duas-colunas'>
            <p>
              <label htmlFor="autor">Autor:</label>
              <input type="text" id="autor" required
                className='campos larguraM' 
                {...register("autor")} />
            </p>
            <p>
              <label htmlFor="pagina" className='margem-esq'>Número de Páginas:</label>
              <input type="number" id="pagina" required
                className='campos larguraP margem-esq' 
                {...register("paginas")} />
            </p>
            
          </div>
          <p>
            <label htmlFor="editora">Editora:</label>
            <input id="Editora" required rows={1}
              className='campos larguraG'
              {...register("editora")}></input>
          </p>
          <p>
            <label htmlFor="sinopse">Sinopse:</label>
            <textarea id="sinopse" required rows={3}
              className='campos larguraG'
              {...register("sinopse")}></textarea>
          </p>
          <p>
            <label htmlFor="imagem">URL da Capa do livro:</label>
            <input type="url" id="imagem" required
              className='campos larguraG' 
              {...register("imagem")} />
          </p>
          <input type="submit" value="Cadastrar" className='btn submit' />
          <input type="reset" value="Limpar" className='btn reset margem-esq' />
        </form>
      </div>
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
export default Inclusao