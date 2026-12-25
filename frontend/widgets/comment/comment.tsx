import type { GetAllCommentsByPostQuery } from "@/graphql/generated";
import { timeAgo } from "@/lib/time-ago";

interface Props {
  comment: GetAllCommentsByPostQuery["getAllCommentsByPost"][0];
}

export default function Comment({ comment }: Props) {
  return (
    <div className="flex items-center">
      <div
        className="size-8 shrink-0 rounded-full"
        style={{ backgroundColor: "#fff" }}
      />

      <div className="ml-2 flex flex-col items-start justify-center text-sm">
        <div className="font-medium underline decoration-transparent transition-colors duration-150 hover:decoration-current">
          {comment.user.username}
        </div>
        <div className="opacity-60">{timeAgo(comment.createdAt)}</div>
      </div>
      {comment.content}
    </div>
  );
}
