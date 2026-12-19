"use client";

import { useGetPostByIdQuery } from "@/graphql/generated";
import { timeAgo } from "@/lib/time-ago";
import PostActions from "@/widgets/home/posts/post-actions";
import { Rss } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function Post() {
  const { postId } = useParams<{ postId: string }>();

  const { data, isLoading, error, refetch } = useGetPostByIdQuery({
    id: postId,
  });
  const post = data?.getPostById;

  const isRssPost = post?.publisher && !post.user;

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  if (!post) {
    return <div>Post not found</div>;
  }

  // TODO: put in extra component
  return (
    <div>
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

        <div className="flex flex-col items-start justify-center ml-2 text-sm">
          <Link
            href={
              post.publisher
                ? post.publisher?.link
                : `/user/${post.user?.username}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline decoration-transparent hover:decoration-current transition-colors duration-150"
          >
            {post.user?.username ?? post.publisher?.name}
          </Link>
          <div className="opacity-60">
            {timeAgo(post.createdAt)} {isRssPost && " · automatisch importiert"}
          </div>
        </div>
      </div>
      <div className="text-2xl font-semibold sm:max-w-[80%] mt-4">
        {post.title}
      </div>
      {post.imageUrl && (
        <div className="relative aspect-video sm:max-w-[75%] mt-4">
          <Image
            src={post.imageUrl}
            alt=""
            fill
            className="rounded-lg object-cover"
            unoptimized
          />
        </div>
      )}
      <p className="sm:max-w-[75%] mt-3 text-[#d0d0d0]">{post.content}</p>

      {post.publisher && (
        <p className="mt-3">
          Weiterlesen bei{" "}
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={post.publisher?.link}
            className="text-blue-500"
          >
            {post.publisher?.name}
          </Link>
        </p>
      )}
      <PostActions post={post} refetch={refetch} />
    </div>
  );
}
