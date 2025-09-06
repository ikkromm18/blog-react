import PostItem from "../components/PostItem";
import { useEffect, useState } from "react";

const Home = () => {
  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((res) => res.json())
      .then((data) => {
        data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const HandleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));

    fetch("http://localhost:3000/posts/" + id, {
      method: "DELETE",
    });
  };

  return (
    <>
      {loading && <h1>Loading...</h1>}
      {error && <h1>{error}</h1>}

      <PostItem posts={posts} HandleDelete={HandleDelete} />
    </>
  );
};

export default Home;
