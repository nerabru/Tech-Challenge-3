import { useState } from "react";

function CreatePost() {
  const [titulo, setTitulo] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [autor, setAutor] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    await fetch("http://localhost:3000/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        titulo,
        conteudo,
        autor,
        createdAt: new Date().toISOString(),
       }),
    });

    alert("Post criado!");
    window.location.href = "/";
  }

  return (
    <div className="container">
      <h1>Criar Post</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <br />

        <input
          type="text"
          placeholder="Autor"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
        />

        <br />

        <textarea
          placeholder="Conteúdo"
          value={conteudo}
          onChange={(e) => setConteudo(e.target.value)}
        />

        <br />

        <button type="submit">Criar</button>
      </form>
    </div>
  );
}

export default CreatePost;