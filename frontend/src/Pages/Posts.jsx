
import useFetch from "../Hooks/Usefetch.js";
import Card from "../components/shared/card.jsx";

function Posts() {
  const {
    data: posts,
    loading,
    error,
  } = useFetch("https://jsonplaceholder.typicode.com/posts");

  if (loading) {
    return <p>Loading opportunities...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Latest Opportunities</h1>

      <div>
        {posts?.slice(0, 10).map((post) => (
          <Card key={post.id} title={post.title}>
            <p>{post.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Posts;
