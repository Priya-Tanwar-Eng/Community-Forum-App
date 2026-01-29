import { fetchPosts } from "../api/postsApi";
import { queryClient } from "../queryClient";

export const postsLoader = async () => {
  await queryClient.prefetchQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  return null;
};
