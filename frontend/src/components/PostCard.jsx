import { useSelector } from "react-redux";
import {useLikePost } from "../mutations/like.mutation";
import { useDeletePost } from "../mutations/posts.mutations";
import { useNavigate } from "react-router";
import "../styles/PostCard.css";

const PostCard = ({ post }) => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const likeMutation = useLikePost();
  const deleteMutation = useDeletePost();

  const alreadyLiked = user
    ? post.likedBy.includes(user.id)
    : false;

  const isAuthor = user && Number(user.id) === Number(post.authorId);

  const handleLikeToggle = () => {
     if (likeMutation.isLoading) return;
    if (!user) {
      alert("Please login to like a post");
      return;
    }

    const updatedPost = alreadyLiked
      ? {
          ...post,
          likes: post.likes - 1,
          likedBy: post.likedBy.filter((id) => id !== user.id),
        }
      : {
          ...post,
          likes: post.likes + 1,
          likedBy: [...post.likedBy, user.id],
        };

    likeMutation.mutate(updatedPost);
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    deleteMutation.mutate(post.id);
  };

  return (
    <div className="post-card">
      <h4
        className="post-title"
        onClick={() => navigate(`/post/${post.id}`)}
      >
        {post.title}
      </h4>
      
      <div className="post-actions">
          <button
            className="like-btn"
            onClick={handleLikeToggle}
            disabled={likeMutation.isLoading}
            style={{ opacity: likeMutation.isLoading ? 0.6 : 1 }}
          >
          {alreadyLiked ? "❤️" : "🤍"} {post.likes}
        </button>
        <span>💬 {post.commentCount || 0}</span>

        {isAuthor && (
          <button className="delete-btn" onClick={handleDelete}>
            🗑 Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default PostCard;
