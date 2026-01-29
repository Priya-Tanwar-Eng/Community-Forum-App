import PostCard from "../components/PostCard";
import { usePostsQuery } from "../queries/posts.queries";

const Feed = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePostsQuery();

  if (!data) {
    return <p>No posts yet. Be the first to create one ✨</p>

  }

  const posts = data?.pages?.flatMap((page) => page.data) ?? [];
  
  return (

    <>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {hasNextPage && (
        <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </button>
      )}
    </>
  );
};


export default Feed;
