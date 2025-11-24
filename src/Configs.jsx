import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import Titulo from './components/Titulo';
import './Inclusao.css';

function Configs() {
  const { register, handleSubmit, setFocus, reset } = useForm();

  async function salvaUsuario(data) {
    const { nome, genero, idade } = data;

    localStorage.setItem('nome', nome);
    localStorage.setItem('genero', genero);
    localStorage.setItem('idade', idade);

    alert("Configurações salvas com sucesso!");
    reset();
  }

  useEffect(() => {
    setFocus('nome');
  }, [setFocus]);

  return (
    <>
      <Titulo />
      <div className='margem-esq'>
        <h1 style={{ marginTop: 0 }}>Configurações do Usuário</h1>

        <form onSubmit={handleSubmit(salvaUsuario)}>
          <p>
            <label htmlFor="nome">Nome do usuário:</label>
            <input
              type="text"
              id="nome"
              required
              className='campos larguraG'
              {...register("nome")}
            />
          </p>

          <div className='duas-colunas'>
            <p>
              <label htmlFor="genero">Gênero Favorito:</label>
              <input
                type="text"
                id="genero"
                required
                className='campos larguraM'
                {...register("genero")}
              />
            </p>

            <p>
              <label htmlFor="idade" className='margem-esq'>Data de Nascimento:</label>
              <input
                type="date"
                id="idade"
                required
                className='campos larguraP margem-esq'
                {...register("idade")}
              />
            </p>
          </div>

          <input type="submit" value="Salvar" className='btn submit' />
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
  );
}

export default Configs;
