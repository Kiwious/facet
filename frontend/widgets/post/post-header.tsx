import type { GetPostByIdQuery } from "@/graphql/generated";
import { timeAgo } from "@/lib/time-ago";
import Image from "next/image";
import Link from "next/link";

interface Props {
  post: GetPostByIdQuery["getPostById"];
}

export default function PostHeader({ post }: Props) {
  const isRssPost = post?.publisher && !post.user;
  return (
    <div className="flex items-center">
      {post.publisher?.imageUrl ? (
        <Image
          src={post.publisher?.imageUrl}
          alt="Publisher Logo"
          width={32}
          height={32}
          className="shrink-0 rounded-full"
          unoptimized
        />
      ) : (
        <div
          className="size-8 shrink-0 rounded-full"
          style={{ backgroundColor: "#fff" }}
        />
      )}

      <div className="ml-2 flex flex-col items-start justify-center text-sm">
        <Link
          href={
            post.publisher
              ? `/publisher/${post.publisher.id}`
              : `/user/${post.user?.username}`
          }
          className="font-medium underline decoration-transparent transition-colors duration-150 hover:decoration-current"
        >
          {post.user?.username ?? post.publisher?.name}
        </Link>
        <div className="opacity-60">
          {timeAgo(post.createdAt)} {isRssPost && " · automatisch importiert"}
        </div>
      </div>
    </div>
  );
}
