import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";

export default function EditPost() {
  const { postId } = useParams();
  const [title, setTitle] = useState();
  const [text, setText] = useState();

  useEffect(() => {
    async function getPost() {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/posts/${postId}`,
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      setTitle(data.title);
      setText(data.text);
    }

    getPost();
  }, [postId]);

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  async function handleEdit(e) {
    e.preventDefault();

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/posts/${postId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          text,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data.message);
      return;
    }

    navigate(`/posts/${postId}`);
  }

  return (
    <>
      <h1>Edit Post</h1>
      <form onSubmit={handleEdit}>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label htmlFor="text">Text:</label>
        <input
          type="text"
          id="text"
          name="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
