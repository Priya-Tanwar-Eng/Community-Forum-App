import {useInfiniteQuery, useQuery} from "@tanstack/react-query"
import {fetchPostById, fetchPosts} from "../api/postsApi"
import { fetchComments } from "../api/commentsApi"

export const usePostsQuery = ()=>{
    return useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}

export const usePostById = (id)=>{
    return useQuery({
        queryKey: ["posts", id],
       queryFn: () => fetchPostById(id),
    })
}

export const useCommentById = (postId)=>{
    return  useQuery({ 
    queryKey: ["comments", postId], 
    queryFn: () => fetchComments(postId), 
  });
}

