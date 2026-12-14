"use client";

import { useGetAllPostsQuery } from "@/graphql/generated";

export default function Home() {
  const { data, isPending, error } = useGetAllPostsQuery();
  const posts = data?.getAllPosts;

  if (isPending) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <main>
      {posts?.map((post) => (
        <div key={post.id}>
          <h2 className="font-bold">{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </main>
  );
}
