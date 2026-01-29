import { useState } from "react";
import { useSelector } from "react-redux";
import { useCreateComment } from "../mutations/useCreateComment";

const ReplyForm = ({ postId, parentId }) => {
  const [text, setText] = useState("");
  const user = useSelector(state => state.auth.user);
  const mutation = useCreateComment(postId);

  const handleSubmit = (e) => {
    e.preventDefault();

    mutation.mutate({
      postId,
      parentId,
      content: text,
      author: {
        id: user.id,
        name: user.username,
      },
      createdAt: new Date().toISOString(),
    });

    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder={parentId ? "Reply..." : "Add comment..."}
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />
      <button type="submit">Post</button>
    </form>
  );
};

export default ReplyForm;
