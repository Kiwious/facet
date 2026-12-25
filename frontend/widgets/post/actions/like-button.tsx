import {
  useCreatePostLikeMutation,
  useRemovePostLikeMutation,
  type GetPostByIdQuery,
} from "@/graphql/generated";
import useAuth from "@/hooks/useAuth";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  post: GetPostByIdQuery["getPostById"];
  refetch: () => void;
}

export default function LikeButton({ post, refetch }: Props) {
  const { user, isAuthenticated } = useAuth();
  const userHasLiked = !!post?.likes.find((like) => like.user.id === user?.id);
  const postId = post.id;
  const likeCount = post?.likes.length;

  const { mutate: createLikePost } = useCreatePostLikeMutation();
  const { mutate: removeLikePost } = useRemovePostLikeMutation();

  const router = useRouter();

  function handleLikeClick() {
    if (!isAuthenticated) {
      return router.push("/login");
    }
    const onSuccess = () => refetch();
    if (userHasLiked) {
      removeLikePost({ postId }, { onSuccess });
    } else {
      createLikePost({ postId }, { onSuccess });
    }
  }

  return (
    <div
      role="button"
      onClick={handleLikeClick}
      className="mt-8 flex cursor-pointer items-center opacity-40 transition-opacity duration-150 hover:opacity-70"
    >
      <Heart
        className="transition-colors duration-150"
        fill={userHasLiked ? "white" : "transparent"}
      />
      <div className="ml-2">{likeCount}</div>
    </div>
  );
}
