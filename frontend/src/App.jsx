import { useEffect, useState } from "react";
import PostCard from "./components/PostCard";
import './App.css'

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://www.reddit.com/r/reactjs.json")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.data.children);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      {posts.map((post) => (
        <PostCard key={post.data.id} post={post.data} />
      ))}
    </div>
  );
}

export default App;
