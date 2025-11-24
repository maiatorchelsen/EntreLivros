import { Link } from 'react-router-dom'
import './Titulo.css'

export default function Titulo() {
  return (
    <>
      <header>
        <img className='logo' src="/logo.png" alt="livros" />
        <h1>EntreLivros - Conectando pessoas através das páginas</h1>
        <nav className='glass-btn'>
        <Link to="/" className='links'>Home</Link>&nbsp;&nbsp;
        <Link to="/inclusao" className='links'>Inclusão</Link>&nbsp;&nbsp;
        <Link to="/pesquisa" className='links'>Pesquisa</Link>&nbsp;&nbsp;
        <Link to="/configs" className='links'>Configuração</Link>&nbsp;&nbsp;
      </nav>
      </header>
      <main>
        <section>
          <div>
          <td></td>
          <h2>Sugestões e Avaliações de Livros Indicados pela Maiara</h2>
        </div>
        </section>
      </main>
       
    </>
  )
}