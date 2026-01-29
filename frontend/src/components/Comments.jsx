import CommentItem from "./CommentItem";
import ReplyForm from "./ReplyForm";
import { useCommentById } from "../queries/posts.queries";
import "../styles/Comments.css";

const Comments = ({ postId }) => {
  const { data: comments = [], isLoading } = useCommentById(postId);

  if (isLoading) return <p>Loading comments...</p>;

  const rootComments = comments.filter(
    (c) => c.parentId === null
  );

  return (
    <div className="comments-section">
      <h3>Comments</h3>

      <ReplyForm postId={postId} parentId={null} />

      {rootComments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          allComments={comments}
          postId={postId}
        />
      ))}
    </div>
  );
};

export default Comments;
