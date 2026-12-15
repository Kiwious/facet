"use client";

import {
  useCreatePostLikeMutation,
  useGetPostByIdQuery,
  useRemovePostLikeMutation,
} from "@/graphql/generated";
import { Heart } from "lucide-react";
import { useParams } from "next/navigation";

export default function Post() {
  const { postId } = useParams<{ postId: string }>();

  const { mutate: createLikePost } = useCreatePostLikeMutation();
  const { mutate: removeLikePost } = useRemovePostLikeMutation();

  const { data, isLoading, error, refetch } = useGetPostByIdQuery({
    id: postId,
  });
  const post = data?.getPostById;
  const likeCount = post?.likes.length;

  const userHasLiked = !!post?.likes.find(
    (like) => like.user.id === "1def1589-de44-45f4-a498-82b9fe3cb96a",
  );

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  function handleLikeClick() {
    const onSuccess = () => refetch();
    if (userHasLiked) {
      removeLikePost({ postId }, { onSuccess });
    } else {
      createLikePost({ postId }, { onSuccess });
    }
  }

  // TODO: put in extra component
  return (
    <div>
      <div className="flex items-center">
        <div className="size-8 bg-black rounded-full mr-2" />
        <div className="font-medium">{post?.user.username}</div>
      </div>
      <div className="text-2xl font-semibold max-w-[80%] mt-4">
        {post?.title}
      </div>
      <p className="max-w-[75%] mt-3 text-[#d0d0d0]">{post?.content}</p>
      <div
        role="button"
        onClick={handleLikeClick}
        className="mt-8 flex items-center cursor-pointer opacity-40 hover:opacity-70 transition-opacity duration-150"
      >
        <Heart
          className="transition-colors duration-150"
          fill={userHasLiked ? "white" : "transparent"}
        />
        <div className="ml-2">{likeCount}</div>
      </div>
    </div>
  );
}
