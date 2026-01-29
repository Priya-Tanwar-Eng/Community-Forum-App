import {useMutation, useQueryClient} from "@tanstack/react-query"
import { createPost, deletePost } from "../api/postsApi"

export const useCreatePost = ()=>{
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn:(newPost)=> createPost(newPost),
        onSuccess:()=>{
            queryClient.invalidateQueries(["posts"])
        }
    })
}


export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePost,

   onMutate: async (postId) => {
  await queryClient.cancelQueries({ queryKey: ["posts"] });

  const previousData = queryClient.getQueryData(["posts"]);

  queryClient.setQueryData(["posts"], (oldData) => {
    if (!oldData) return oldData;

    return {
      ...oldData,
      pages: oldData.pages.map((page) => ({
        ...page,
        data: page.data.filter((post) => post.id !== postId),
      })),
    };
  });

  return { previousData };
},


    onError: (_err, _postId, context) => {
      queryClient.setQueryData(["posts"], context.previousPosts);
    },

    onSettled: () => {
      queryClient.invalidateQueries(["posts"]);
    },
  });
};
