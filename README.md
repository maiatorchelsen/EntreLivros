# EntreLivros
**EntreLivros** é uma aplicação web desenvolvida para conectar pessoas através de livros, permitindo inclusão, pesquisa, avaliação e comentários sobre livros.

## Funcionalidades

- **Inclusão de Livros**: Adicione novos livros com informações detalhadas, como título, autor, gênero, ano de publicação, número de páginas, editora e sinopse.
- **Pesquisa de Livros**: Pesquise livros pelo título ou gênero.
- **Avaliações e Comentários**: Avalie livros e deixe comentários.
- **Configurações do Usuário**: Personalize suas preferências, como nome e gênero favorito.(em testes)

## Tecnologias Utilizadas

- **Frontend**: React.js
- **Estilização**: CSS com responsividade para dispositivos móveis.
- **Backend**: Simulado com JSON Server (para testes locais).
- **Outras Bibliotecas**: React Router para navegação.

## Como Executar o Projeto

1. **Clone o repositório**:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd entrelivros
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o servidor JSON**:
   ```bash
   npx json-server --watch db.json --port 3000
   ```

4. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm start
   ```

5. Acesse a aplicação em `http://localhost:3000`.

## Estrutura do Projeto

- **`src/components`**: Contém os componentes reutilizáveis, como `Titulo`, `CardLivros`, etc.
- **`src/assets`**: Contém imagens e outros recursos estáticos.
- **`src`**: Contém as páginas principais (`Inclusao`, `Pesquisa`, `Comentarios`, `Configs`).

## Responsividade

O projeto foi projetado para ser responsivo, garantindo uma boa experiência em dispositivos móveis e desktops.

## Autor

- **Maiara T. S.**
- [Instagram](https://www.instagram.com/o_livro_da_bruxa)
