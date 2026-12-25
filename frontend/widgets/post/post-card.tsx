import type { GetAllPostsQuery } from "@/graphql/generated";
import { cn } from "@/lib/cn";
import { timeAgo } from "@/lib/time-ago";
import Image from "next/image";
import Link from "next/link";

type Post = GetAllPostsQuery["getAllPosts"][0];

interface Props {
  /** Author is optional: the publisher page does not load it */
  post: Omit<Post, "user" | "publisher"> &
    Partial<Pick<Post, "user" | "publisher">>;
  /** Full row with the image on the right, instead of a card with the image on top */
  wide?: boolean;
}

export default function PostCard({ post, wide }: Props) {
  return (
    <Link
      href={`/post/${post.id}`}
      className={cn(
        "flex min-w-0 gap-3",
        wide ? "flex-row-reverse justify-between" : "flex-col",
      )}
    >
      {(post.imageUrl || !wide) && (
        <div
          className={cn(
            "relative aspect-video shrink-0 overflow-hidden rounded-xl bg-hover",
            wide && "w-1/3",
          )}
        >
          {post.imageUrl && (
            <Image
              src={post.imageUrl}
              alt=""
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              unoptimized
            />
          )}
        </div>
      )}
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-sm">
          {post.publisher?.imageUrl && (
            <Image
              src={post.publisher.imageUrl}
              alt=""
              width={16}
              height={16}
              className="shrink-0 rounded-full"
              unoptimized
            />
          )}
          {(post.user?.username || post.publisher?.name) && (
            <span className="truncate font-medium">
              {post.user?.username ?? post.publisher?.name}
            </span>
          )}
          <span className="shrink-0 opacity-60">{timeAgo(post.createdAt)}</span>
        </div>
        <div className="mt-1 line-clamp-2 font-medium">{post.title}</div>
        <p className="mt-1 line-clamp-1 text-sm opacity-60">{post.content}</p>
      </div>
    </Link>
  );
}
