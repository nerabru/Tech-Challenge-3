import { useEffect, useState } from "react";
import { getPosts } from "../services/api";
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getPosts();
        setPosts(data || []);
      } catch (error) {
        console.error("Erro ao carregar posts:", error);
      }
    }

    loadPosts();
  }, []);

  const filteredPosts = posts.filter((post) =>
    (post.titulo || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="header">Blog News</div>

      <div className="container">
        {/* 🔍 BUSCA */}
        <input
          type="text"
          placeholder="Buscar notícias..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* 🔐 LOGIN / ADMIN */}
        <Link to="/login">
          <button>Login</button>
        </Link>

        <br /><br />

        {/* ➕ CRIAR */}
        <Link to="/create">
          <button>Criar Post</button>
        </Link>

        {filteredPosts.length === 0 ? (
          <p>Nenhum post encontrado</p>
        ) : (
          filteredPosts.map((post, index) => (
            <div key={index} className="post-card">
              <Link to={`/post/${post._id}`}>
                <h2>{post.titulo || "Sem título"}</h2>
              </Link>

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
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Home;