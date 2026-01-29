import API from "./api";

export const fetchPosts = async ({ pageParam = 1 }) => {
  const res = await API.get(`/posts?_page=${pageParam}&_limit=5&_sort=createdAt&_order=desc`);

  return {
    data: res.data,
    nextPage: res.data.length === 5 ? pageParam + 1 : undefined,
  };
};


export const createPost = async (newPost) => {
    console.log(newPost)
    try {
        const res = await API.post("/posts", newPost);
        return res.data 
    } catch (error) {
        throw error
    }
}

export const fetchPostById = async (id) => {
    try {
         const res = await API.get(`/posts/${id}`);
        return res.data;
    } catch (error) {
        throw error
    }
 
};


export const updatePost = async (post) => {
  const res = await API.put(`/posts/${post.id}`, post);
  return res.data;
};



export const deletePost = async (postId, token) => {
  try {
    const res = await API.delete( `/posts/${postId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return postId;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to delete post"
    );
  }
};

