import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createComment } from "../api/commentsApi";

export const useCreateComment = (postId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"]);
      queryClient.invalidateQueries(["comments", postId]);
    },
  });
};
