import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Admin() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/login");
    } else {
      loadPosts();
    }
  }, []);

  async function loadPosts() {
    try {
      const response = await fetch("http://localhost:3000/posts");
      const data = await response.json();
      setPosts(data || []);
    } catch (error) {
      console.error("Erro ao carregar posts:", error);
    }
  }

  async function handleDelete(id) {
    const confirmDelete = confirm("Tem certeza que deseja deletar?");

    if (!confirmDelete) return;

    await fetch(`http://localhost:3000/posts/${id}`, {
      method: "DELETE",
    });

    alert("Post deletado!");
    loadPosts();
  }

  return (
    <>
      <div className="header">Administração</div>

      <div className="container">
        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
          style={{ marginBottom: "20px", backgroundColor: "gray" }}
        >
          Logout
        </button>

        {posts.length === 0 ? (
          <p>Nenhum post encontrado</p>
        ) : (
          posts.map((post, index) => (
            <div key={index} className="post-card">
              <h2>{post.titulo || "Sem título"}</h2>

              <p>{post.conteudo || "Sem conteúdo"}</p>

              {post.autor && (
                <p>
                  <strong>{post.autor}</strong>
                </p>
              )}

              {post.createdAt && (
                <p style={{ fontSize: "12px", color: "gray" }}>
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
              )}

              <br />

              <Link to={`/edit/${post._id}`}>
                <button>Editar</button>
              </Link>

              <button
                onClick={() => handleDelete(post._id)}
                style={{ marginLeft: "10px", backgroundColor: "#cc0000" }}
              >
                Deletar
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Admin;