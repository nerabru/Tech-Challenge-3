# 🚀 Tech Challenge – Sistema de Blog

## 📌 Sobre o Projeto

Este projeto consiste no desenvolvimento de um sistema de blog completo, com integração entre frontend e backend, permitindo a criação, edição, exclusão e visualização de postagens.

Além das funcionalidades básicas de um CRUD, o sistema conta com autenticação de usuário e controle de acesso à área administrativa, garantindo maior segurança e organização das informações.

O projeto foi desenvolvido com foco em boas práticas de desenvolvimento, organização de código e experiência do usuário.

---

## 🛠️ Tecnologias Utilizadas

### 🔹 Frontend

* React.js
* React Router DOM
* CSS

### 🔹 Backend

* Node.js
* Express

### 🔹 Outros

* JavaScript (ES6+)
* Fetch API
* LocalStorage (autenticação simples)

---

## ⚙️ Funcionalidades

* 📄 Listagem de posts
* 🔍 Busca de posts por palavras-chave
* ➕ Criação de novos posts
* ✏️ Edição de posts existentes
* ❌ Exclusão de posts
* 👁️ Visualização completa de um post
* 🔐 Sistema de login
* 🛠️ Área administrativa protegida

---

## 🧱 Estrutura do Projeto

```
projeto-blog/
├── blog api(backend)/
│   ├── server.js
│   └── routes/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
├── README.md
└── documentação.pdf
```

---

## ▶️ Como Executar o Projeto

### 🔹 1. Clonar o repositório

```
git clone https://github.com/SEU-USUARIO/tech-challenge-blog.git
```

---

### 🔹 2. Rodar o Backend

```
cd backend
npm install
npm start
```

---

### 🔹 3. Rodar o Frontend

```
cd frontend
npm install
npm run dev
```

---

### 🔹 4. Acessar o sistema

Abra o navegador em:

```
http://localhost:5173
```

---

## 🔐 Autenticação

Para acessar a área administrativa:

```
Usuário: admin
Senha: 123
```

A autenticação é realizada utilizando LocalStorage e controla o acesso às rotas protegidas.

---

## 🔗 Endpoints da API

* `GET /posts` → Listar posts
* `GET /posts/:id` → Buscar post por ID
* `POST /posts` → Criar post
* `PUT /posts/:id` → Editar post
* `DELETE /posts/:id` → Excluir post

---

## 🎨 Interface

O sistema foi desenvolvido com uma interface inspirada em portais de notícias, priorizando:

* Organização visual
* Hierarquia de informações
* Facilidade de navegação
* Experiência do usuário

---

## 📄 Documentação

A documentação completa do projeto está disponível no arquivo:

```
tech_challenge_blog.pdf
```

---

## 🧠 Conceitos Aplicados

Durante o desenvolvimento foram aplicados conceitos importantes como:

* Consumo de APIs REST
* Gerenciamento de estado com React
* Roteamento com React Router
* Integração Frontend + Backend
* Autenticação e controle de acesso
* Boas práticas de organização de código

---

## 👨‍💻 Autor

**Bruno Barros**

---

## 📌 Considerações Finais

O projeto atende integralmente aos requisitos propostos pela disciplina, incluindo funcionalidades adicionais que agregam valor, como autenticação e melhorias visuais.

A aplicação apresenta uma estrutura sólida, organizada e pronta para evolução, demonstrando domínio dos conceitos fundamentais de desenvolvimento web moderno.

---
