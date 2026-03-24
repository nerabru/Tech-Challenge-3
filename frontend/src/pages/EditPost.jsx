import { useEffect, useState } from "react";

function EditPost() {
  const [titulo, setTitulo] = useState("");
  const [conteudo, setConteudo] = useState("");

  const id = window.location.pathname.split("/")[2];

  useEffect(() => {
    async function loadPost() {
      const response = await fetch(`http://localhost:3000/posts/${id}`);
      const data = await response.json();

      setTitulo(data.titulo);
      setConteudo(data.conteudo);
    }

    loadPost();
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();

    await fetch(`http://localhost:3000/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        titulo,
        conteudo,
      }),
    });

    alert("Post atualizado!");

    window.location.href = `/post/${id}`;
  }

  return (
    <div>
      <h1>Editar Post</h1>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <br />

        <textarea
          value={conteudo}
          onChange={(e) => setConteudo(e.target.value)}
        />

        <br />

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default EditPost;