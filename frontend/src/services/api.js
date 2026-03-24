const API_URL = "http://localhost:3000";

export async function getPosts() {
  try {
    const response = await fetch(`${API_URL}/posts`);

    if (!response.ok) {
      throw new Error("Erro ao buscar posts");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro na API:", error);
    return [];
  }
}

export async function createPost(post) {
  try {
    const response = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(post),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao criar post:", error);
  }
}