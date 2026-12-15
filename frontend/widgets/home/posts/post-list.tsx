"use client";

import { useGetAllPostsQuery } from "@/graphql/generated";
import PostItem from "./post-item";

export default function PostList() {
  const { data, isLoading, error } = useGetAllPostsQuery();
  const posts = data?.getAllPosts;

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <div className="flex flex-col space-y-2">
      {posts?.map((post, i) => (
        <PostItem key={`${post.id}-${i}`} post={post} />
      ))}
    </div>
  );
}
