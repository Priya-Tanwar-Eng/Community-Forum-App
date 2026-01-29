import { useParams } from "react-router";
import { lazy, Suspense } from "react";
import { usePostById } from "../queries/posts.queries";
import "../styles/PostDetail.css";

const Comments = lazy(() => import("../components/Comments"));

function PostDetail() {
  const { id } = useParams();
  const { data, isLoading, error } = usePostById(id);

  if (isLoading) return <p className="loading">Loading post...</p>;
  if (error) return <p className="error">Error loading post</p>;

  return (
    <div className="post-detail">
      <h2 className="post-title">{data.title}</h2>
      <p className="post-content">{data.content}</p>

    <div className="post-author">
      <img
        src={data.author?.avatar || "/default-avatar.png"} 
        alt={data.author?.username || "Author"}
        onError={(e) => { e.target.src = "/default-avatar.png"; }}
      />
      <b>{data.author?.displayName || "Unknown Author"}</b>
    </div>


      <hr />

      <Suspense fallback={<p>Loading comments...</p>}>
        <Comments postId={id} />
      </Suspense>
    </div>
  );
}

export default PostDetail;
