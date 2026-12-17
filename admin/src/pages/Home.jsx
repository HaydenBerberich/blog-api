import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import { Link } from "react-router";

export default function Home() {
  const { user } = useOutletContext();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function getPosts() {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/posts`);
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
    navigate("/login");
  };

  return (
    <>
      <h1>Home</h1>
      {user ? (
        <>
          <button onClick={logout}>Logout</button>
          <p>Welcome, {user.username}</p>
          <Link to="/posts/create">Create Post</Link>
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
      ) : (
        <Link to="/login">Login</Link>
      )}
    </>
  );
}
