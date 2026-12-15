"use client";

import { useGetPostByIdQuery } from "@/graphql/generated";
import PostActions from "@/widgets/home/posts/post-actions";
import { useParams } from "next/navigation";

export default function Post() {
  const { postId } = useParams<{ postId: string }>();

  const { data, isLoading, error, refetch } = useGetPostByIdQuery({
    id: postId,
  });
  const post = data?.getPostById;

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  if (!post) {
    return <div>Post not found</div>;
  }

  // TODO: put in extra component
  return (
    <div>
      <div className="flex items-center">
        <div className="size-8 bg-black rounded-full mr-2" />
        <div className="font-medium">{post.user.username}</div>
      </div>
      <div className="text-2xl font-semibold sm:max-w-[80%] mt-4">
        {post.title}
      </div>
      <p className="sm:max-w-[75%] mt-3 text-[#d0d0d0]">{post.content}</p>
      <PostActions post={post} refetch={refetch} />
    </div>
  );
}
