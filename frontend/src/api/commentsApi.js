import API from "./api";

export const fetchComments = async (postId) => {
  const res = await API.get(`/comments?postId=${postId}`);
  return res.data;
};

export const createComment = async (comment) => {
  const res = await API.post("/comments", comment);
  const postId = comment.postId
  
  const postRes = await API.get(`/posts/${postId}`);
  const post = postRes.data;

  await API.put(`/posts/${postId}`, {
    ...post,
    commentCount: post.commentCount + 1,
  });
  return res.data;
};


export const deleteComment = async ({ commentId, postId }) => {
  await API.delete(`/comments/${commentId}`);

  const postRes = await API.get(`/posts/${postId}`);
  const post = postRes.data;

  await API.put(`/posts/${postId}`, {
    ...post,
    commentCount: post.commentCount - 1,
  });
};

