import { useState } from "react";
import { useNavigate } from "react-router";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await fetch(`${import.meta.env.VITE_API_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        text,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log(data.message);
      return;
    }

    navigate(`/posts/${data.id}`);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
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
