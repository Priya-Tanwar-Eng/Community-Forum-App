import ReplyForm from "./ReplyForm";
import "../styles/Comments.css";

const CommentItem = ({ comment, allComments, postId }) => {
  const replies = allComments.filter(
    (c) => c.parentId === comment.id
  );

  return (
    <div className="comment">
      <p className="comment-text">
        <b>{comment.author.name}</b> {comment.content}
      </p>

      <ReplyForm postId={postId} parentId={comment.id} />

      {replies.length > 0 && (
        <div className="replies">
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              allComments={allComments}
              postId={postId}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentItem;
