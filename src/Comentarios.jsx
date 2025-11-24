import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Titulo from "./components/Titulo";
import { Estrelas } from "./components/Estrelas";
import './Comentarios.css'


function Comentarios() {
  const { livroId } = useParams();
  const [livro, setLivro] = useState({})

  useEffect(() => {
    async function getLivro() {
      try {
        const response = await fetch(`http://localhost:3000/livros/${livroId}`);
        if (!response.ok) return;
        const livro2 = await response.json();
        setLivro(livro2);
      } catch (err) {
        console.error('Erro ao buscar livro:', err);
      }
    }

    if (livroId) getLivro();
  }, [livroId]);

  useEffect(() => {
    function onLivroAtualizado(e) {
      const atualizado = e?.detail;
      if (!atualizado) return;
      if (String(atualizado.id) === String(livroId)) {
        setLivro(atualizado);
      }
    }

    window.addEventListener('livroAtualizado', onLivroAtualizado);
    return () => window.removeEventListener('livroAtualizado', onLivroAtualizado);
  }, [livroId]);
  

  const listaComentarios = [];
  if (livro.comentarios) {
    for (let i = 0; i < livro.comentarios.length; i++) {
      listaComentarios.push(
        <tr key={livro.comentarios [i]}>
          <td>{livro.nomes[i]}</td>
          <td>{livro.comentarios[i]}</td>
          <td><Estrelas num={livro.notas[i]} /></td>
        </tr>
      );
    }
  }

  function calculaMedia() {
    const notas = livro.notas || [];
    if (notas.length === 0) return 0;
    const soma = notas.reduce((acc, n) => acc + Number(n), 0);
    return soma / notas.length;
  }
  const media = calculaMedia();

  return (
    <>
      <Titulo />
      <h1>Comentários sobre o Livro:  {livro.titulo}</h1>

      <div className="media-avaliacao">
        { (livro.notas && livro.notas.length > 0) ? (
          <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
            <Estrelas num={media} />
            <span style={{fontWeight: 'bold'}}>{media.toFixed(1)} / 5 ({livro.notas.length} avaliações)</span>
          </div>
        ) : (
          <div>Nenhuma avaliação ainda.</div>
        ) }
      </div>

      <div className="comentarios">
        {livro?.imagem ? (
          <img src={livro.imagem} alt="Capa do livro" />
        ) : (
          <div className="placeholder-imagem">Sem imagem</div>
        )}

        <div className="comentar">
          <h2>Comentários e Avaliações dos Usuários</h2>

          <table>
            <thead>
              <tr>
                <th>Nome do Usuário</th>
                <th>Comentário sobre o livro</th>
                <th>Nota</th>
              </tr>
            </thead>
            <tbody>
              {listaComentarios}
            </tbody>
          </table>
        </div>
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

export default Comentarios;