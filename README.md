# Catalogo de Jogos

Projeto simples para cadastro, listagem, edicao, exclusao e visualizacao de jogos.

## Estrutura

```text
meudeus/
  backend/
  frontend/
  db/
```

- `frontend`: interface em React + Material UI
- `backend`: API em Node.js + Express
- `db`: script SQL para criar o banco e popular dados iniciais

## Pre-requisitos

Antes de rodar o projeto, voce precisa ter instalado:

- Node.js
- npm
- MySQL Server

## 1. Clonar o projeto em uma pasta


```bash
git clone https://github.com/GMizuguti/pjbl5

```

## 2. Configurar o banco de dados

Crie o banco executando o script:

- schema.sql

Esse script:

- cria o banco `catalogo_jogos`
- cria a tabela `jogos`
- insere alguns dados iniciais

Ou utilize o dump para importar os dados:

- dumpBanco.sql


## 3. Configurar a conexao com o MySQL

Confira o arquivo:

- db.js

Ele já vem populado com um user e senha padrão, altere para as suas credenciais:

```js
import mysl from "mysql2";

export const db = mysl.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "catalogo_jogos"
});
```

## 4. Instalar as dependencias

### Backend

Caso esteja utilizando o Visual Studio Code, certifique-se que o terminal seja Command Prompt (cmd), e que o diretorio atual seja a raiz do projeto, caso não seja, navegue até ele.

```bash
cd backend
npm install
```

### Frontend

Em outro terminal:

```bash
cd frontend
npm install
```

## 5. Rodar o projeto

Você precisa manter backend e frontend rodando ao mesmo tempo.

### Iniciar o backend

No terminal dentro de `backend`:

```bash
npm run start
```

O backend roda em:


### Iniciar o frontend

No terminal dentro de `frontend`:

```bash
npm start
```


## Observacoes

- Se a porta `8800` estiver em uso, finalize o processo anterior antes de subir o backend.
- Caso apenas o PowerShell esteja disponivel, utilize use:

```bash
cmd /c npm.cmd install
cmd /c npm.cmd start
```

## Tecnologias

- React
- Material UI
- React Router
- Axios
- Node.js
- Express
- MySQL
- mysql2
