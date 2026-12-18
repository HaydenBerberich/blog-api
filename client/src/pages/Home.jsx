import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import { Link } from "react-router";

export default function Home() {
  const { user, setUser } = useOutletContext();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function getPosts() {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/posts/published`,
      );
      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      setPosts(data);
    }

    getPosts();
  }, []);

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  const postsHtml = (
    <>
      <h2>Posts</h2>
      {posts.map((post) => {
        return (
          <div key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
            <br />
          </div>
        );
      })}
    </>
  );

  return (
    <>
      <h1>Home</h1>
      {user ? (
        <>
          <button onClick={logout}>Logout</button>
          <p>Welcome, {user.username}</p>
          {postsHtml}
        </>
      ) : (
        <>
          <Link to="/sign-up">Sign Up</Link>
          <Link to="/login">Login</Link>
          {postsHtml}
        </>
      )}
    </>
  );
}
