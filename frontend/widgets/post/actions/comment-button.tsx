import type { GetPostByIdQuery } from "@/graphql/generated";
import { MessageSquareMore } from "lucide-react";

interface Props {
  post: GetPostByIdQuery["getPostById"];
}

export default function CommentButton({ post }: Props) {
  return (
    <div className="mt-8 flex cursor-pointer items-center opacity-40 transition-opacity duration-150 hover:opacity-70">
      <MessageSquareMore className="transition-colors duration-150" />
      <div className="ml-2">{post.commentCount}</div>
    </div>
  );
}
