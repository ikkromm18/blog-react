import PostItem from "../components/PostItem";
import { useState } from "react";

const Home = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "Games dan Book",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius labore odio, ducimus quo blanditiis excepturi accusantium a sed tempora, non quos voluptatem repellendus at quae quaerat odit harum placeat nostrum consectetur iusto! Doloremque eveniet facere facilis. Natus eligendi officia porro.",
      created_at: "10/08/2025",
    },
    {
      id: 2,
      title: "Uliyana",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius labore odio, ducimus quo blanditiis excepturi accusantium a sed tempora, non quos voluptatem repellendus at quae quaerat odit harum placeat nostrum consectetur iusto! Doloremque eveniet facere facilis. Natus eligendi officia porro.",
      created_at: "10/28/2025",
    },
  ]);

  const HandleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <>
      <PostItem posts={posts} HandleDelete={HandleDelete} />
    </>
  );
};

export default Home;
