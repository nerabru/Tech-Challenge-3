import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function loadPost() {
      const response = await fetch(`http://localhost:3000/posts/${id}`);
      const data = await response.json();
      setPost(data);
    }

    loadPost();
  }, [id]);

  if (!post) return <p>Carregando...</p>;

  return (
    <div className="container">
      <h1>{post.titulo}</h1>

      {post.autor && <p><strong>{post.autor}</strong></p>}

      {post.createdAt && (
        <p style={{ fontSize: "12px", color: "gray" }}>
          {new Date(post.createdAt).toLocaleDateString()}
        </p>
      )}

      <p>{post.conteudo}</p>
    </div>
  );
}

export default Post;