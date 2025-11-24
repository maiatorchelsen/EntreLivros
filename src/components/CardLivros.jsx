import React from 'react';
import './CardLivros.css';
import './SwalCustom.css';
import withReactContent from "sweetalert2-react-content";
import Swal from 'sweetalert2';
import { Estrelas } from './Estrelas';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

const MySwal = withReactContent(Swal);

function CardLivros({ livro, setLivros }) {
  const { register, handleSubmit, reset, setValue } = useForm();
  const [notaPreview, setNotaPreview] = React.useState('');

  // 🔹 Garante que os arrays existam
  const nomes = livro.nomes || [];
  const comentarios = livro.comentarios || [];
  const notas = livro.notas || [];

  // Função para enviar comentário
  async function enviarComentario(data) {
    const { nome, comentario, nota } = data;

    // Atualiza o objeto do livro 
    const livroAtualizado = {
      ...livro,
      nomes: [...nomes, nome],
      comentarios: [...comentarios, comentario],
      notas: [...notas, Number(nota)]
    };

    try {
      const resposta = await fetch(`http://localhost:3000/livros/${livro.id}`, {
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(livroAtualizado),
      });

      if (!resposta.ok) throw new Error("Erro ao incluir avaliação do livro...");

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: `<span style="font-family: 'Arial'">Ok! Avaliação cadastrada com sucesso</span>`,
        showConfirmButton: false,
        timer: 2000,
      });

      const respostaLista = await fetch("http://localhost:3000/livros");
      const dados = await respostaLista.json();
      setLivros(dados.reverse());


      try {
        window.dispatchEvent(new CustomEvent('livroAtualizado', { detail: livroAtualizado }));
      } catch (e) {
        console.error('Erro ao disparar evento livroAtualizado', e);
      }

    } catch (erro) {
      console.error("Erro: " + erro.message);
    }

    reset(); 
    setNotaPreview('');
  }

  function avaliarLivro() {
    MySwal.fire({
      title: <span>📖 Avaliação: {livro.titulo}</span>,
      html: (
        <form
          onSubmit={handleSubmit(enviarComentario)}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginTop: '10px' }}
        >
          <input
            type="text"
            placeholder="Seu nome"
            className="swal2-input"
            style={{ width: 280 }}
            required
            {...register('nome')}
          />
          <input
            type="text"
            placeholder="Comentário"
            className="swal2-input"
            style={{ width: 280 }}
            required
            {...register('comentario')}
          />
         <input
            type="number"
            placeholder="Nota (1 a 5)"
            className="swal2-input"
            style={{ width: 280 }}
            min="1"
            max="5"
            step="0.5"
            required
            {...register('nota', { valueAsNumber: true })}
            onInput={(e) => setNotaPreview(e.target.value)}
          />
   <div style={{ marginTop: 4, fontSize: 14 }}>
  Nota selecionada: <strong>{notaPreview || '—'}</strong>
       </div>
          <button type="submit" className="swal2-confirm swal2-styled" style={{ marginTop: '15px' }}>
            Enviar Avaliação
          </button>
        </form>
      ),
      showConfirmButton: false,
      backdrop: `rgba(0,0,0,0.3) left top no-repeat`,
      customClass: { popup: 'swal2-popup', title: 'swal2-title' },
    });
  }

  function calculaMedia() {
    const notasValidas = notas.length > 0 ? notas : [];
    if (notasValidas.length === 0) return 0;

    const soma = notasValidas.reduce((acc, n) => acc + n, 0);
    return soma / notasValidas.length;
  }

  return (
    <div className='card'>
      <img src={livro.imagem} alt="capa do livro" />
      <div className='textcard'>
        <h2>{livro.titulo}</h2>
        <p>Autor - {livro.autor}</p>
        <p>Ano de publicação - {livro.ano}</p>
        <p>Gênero - {livro.genero}</p>
        <p>{livro.paginas} páginas</p>
        <p>Editora - {livro.editora}</p>
        <p className='p-sinopse'>Sinopse - {livro.sinopse}</p>

        {(!notas || notas.length === 0) ? (
          <img src="./new.png" alt="Novo" className="new" />
        ) : (
          <div className='estrelas-link'>
            <Estrelas num={calculaMedia()} />
            <Link to={`comentarios/${livro.id}`} className='textcoment'>Comentários</Link>
          </div>
        )}

        <button className='btn-avaliar' onClick={avaliarLivro}>Avaliar</button>
      </div>
    </div>
  );
}

export default CardLivros;
