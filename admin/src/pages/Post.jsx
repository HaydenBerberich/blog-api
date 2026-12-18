import { useEffect, useState } from "react";
import { useParams, useOutletContext, Link, useNavigate } from "react-router";

export default function Posts() {
  const { user } = useOutletContext();
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [editingComment, setEditingComment] = useState(null);
  const [edittedComment, setEdittedComment] = useState("");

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

      setPost(data);
    }

    getPost();

    async function getComments() {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/posts/${postId}/comments`,
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      setComments(data);
    }

    getComments();
  }, [postId]);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  async function handleDelete() {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/posts/${postId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!response.ok) {
      const data = await response.json();
      console.log(data.message);
      return;
    }

    navigate("/");
  }

  async function handleCommentSubmit(e) {
    e.preventDefault();

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/posts/${postId}/comments`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text: comment,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data.message);
      return;
    }

    setComments((prev) => [...prev, data]);
    setComment("");
  }

  async function handleDeleteComment(id) {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/comments/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!response.ok) {
      const data = await response.json();
      console.log(data.message);
      return;
    }

    setComments((prev) => prev.filter((comment) => comment.id !== id));
  }

  async function handleEdit(e) {
    e.preventDefault();

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/comments/${editingComment}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text: edittedComment,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data.message);
      return;
    }

    setComments((prev) =>
      prev.map((comment) => (comment.id === editingComment ? data : comment)),
    );

    setEditingComment(null);
    setEdittedComment("");
  }

  async function handlePublish() {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/posts/${postId}/publish`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data.message);
      return;
    }

    setPost(data);
  }

  if (!post) return <p>Loading...</p>;

  return (
    <>
      <h1>{post.title}</h1>
      <h2>{post.user.username}</h2>
      <p>{post.text}</p>
      {user.id === post.userId && (
        <>
          <Link to={`/posts/${post.id}/edit`}>Edit</Link>
          <button onClick={handleDelete}>Delete</button>
          <button onClick={handlePublish}>
            {post.published ? "Unpublish" : "Publish"}
          </button>
        </>
      )}
      <h2>Comments</h2>
      <form onSubmit={handleCommentSubmit}>
        <label htmlFor="comment">Add Comment:</label>
        <input
          type="text"
          id="comment"
          name="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      {comments.map((comment) => (
        <div key={comment.id}>
          <h3>{comment.user.username}</h3>
          {comment.id === editingComment ? (
            <form onSubmit={handleEdit}>
              <label htmlFor="comment">Edit Comment:</label>
              <input
                type="text"
                id="comment"
                name="comment"
                value={edittedComment}
                onChange={(e) => setEdittedComment(e.target.value)}
              />
              <button type="submit">Submit</button>
            </form>
          ) : (
            <>
              <p>{comment.text}</p>
              <button onClick={() => handleDeleteComment(comment.id)}>
                Delete
              </button>
              <button
                onClick={() => {
                  setEditingComment(comment.id);
                  setEdittedComment(comment.text);
                }}
              >
                Edit
              </button>
            </>
          )}
        </div>
      ))}
    </>
  );
}
