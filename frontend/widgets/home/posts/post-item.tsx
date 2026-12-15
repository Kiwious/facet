import type { GetAllPostsQuery } from "@/graphql/generated";
import Link from "next/link";

interface Props {
  post: GetAllPostsQuery["getAllPosts"][0];
}

export default function PostItem({ post }: Props) {
  return (
    <Link href={`/post/${post.id}`} className="flex items-center gap-2.5">
      <div className="size-4 bg-black rounded-full"></div>
      <div className="hover:opacity-60 transition-opacity duration-150">
        {post.title}
      </div>
    </Link>
  );
}
