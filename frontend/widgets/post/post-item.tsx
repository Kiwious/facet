import type { GetAllPostsQuery } from "@/graphql/generated";
import Image from "next/image";
import Link from "next/link";

interface Props {
  post: GetAllPostsQuery["getAllPosts"][0];
}

export default function PostItem({ post }: Props) {
  const isNew =
    new Date().getTime() - new Date(post.createdAt).getTime() < 30 * 60_000;
  return (
    <Link href={`/post/${post.id}`} className="flex items-center gap-2.5">
      {post.publisher?.imageUrl ? (
        <Image
          src={post.publisher?.imageUrl}
          alt="Publisher Logo"
          width={16}
          height={16}
          className="shrink-0 rounded-full"
          unoptimized
        />
      ) : (
        <div
          className="size-4 shrink-0 rounded-full"
          style={{ backgroundColor: "#fff" }}
        />
      )}
      {isNew && <div className="size-2 rounded-full bg-blue-600" />}
      <div className="transition-opacity duration-150 hover:opacity-60">
        {post.title}
      </div>
    </Link>
  );
}
