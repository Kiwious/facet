import { GetPostByIdQuery } from "@/graphql/generated";
import LikeButton from "./actions/like-button";
import ShareButton from "./actions/share-button";
import CommentButton from "./actions/comment-button";

interface Props {
  post: GetPostByIdQuery["getPostById"];
  refetch: () => void;
}

export default function PostActions({ post, refetch }: Props) {
  return (
    <div className="flex items-center gap-x-4">
      <LikeButton post={post} refetch={refetch} />
      <CommentButton post={post} />
      <ShareButton />
    </div>
  );
}
