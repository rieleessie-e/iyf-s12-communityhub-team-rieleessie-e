import { useState, useEffect } from "react";

export default function Week9() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [likes, setLikes] = useState({});
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        setLoading(true);
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5",
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Failed to load posts");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Could not load posts. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Week 9 - CommunityHub - Glory</h1>
      <p>You have been on this page for {seconds} seconds</p>
      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <button
            onClick={() =>
              setLikes((prev) => ({
                ...prev,
                [post.id]: (prev[post.id] || 0) + 1,
              }))
            }
          >
            Like ❤️ {likes[post.id] || 0}
          </button>
        </div>
      ))}
    </div>
  );
}
  
    
  























