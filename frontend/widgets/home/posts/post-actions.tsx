import {
  GetPostByIdQuery,
  useCreatePostLikeMutation,
  useRemovePostLikeMutation,
} from "@/graphql/generated";
import { Forward, Heart } from "lucide-react";

interface Props {
  post: GetPostByIdQuery["getPostById"];
  refetch: () => void;
}

export default function PostActions({ post, refetch }: Props) {
  const userHasLiked = !!post?.likes.find(
    (like) => like.user.id === "1def1589-de44-45f4-a498-82b9fe3cb96a",
  );
  const postId = post.id;
  const likeCount = post?.likes.length;

  const { mutate: createLikePost } = useCreatePostLikeMutation();
  const { mutate: removeLikePost } = useRemovePostLikeMutation();

  function handleLikeClick() {
    const onSuccess = () => refetch();
    if (userHasLiked) {
      removeLikePost({ postId }, { onSuccess });
    } else {
      createLikePost({ postId }, { onSuccess });
    }
  }

  return (
    <div className="flex items-center gap-x-4">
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
      <div className="mt-8 flex items-center cursor-pointer opacity-40 hover:opacity-70 transition-opacity duration-150">
        <Forward className="transition-colors duration-150" />
      </div>
    </div>
  );
}
