import { useGetPostByIdQuery } from "@/graphql/generated";
import { timeAgo } from "@/lib/time-ago";
import Image from "next/image";
import Link from "next/link";
import PostActions from "./post-actions";
import PostHeader from "./post-header";
import CommentPreview from "../comment/comment-preview";

interface Props {
  postId: string;
}

export default function Post({ postId }: Props) {
  const { data, isLoading, error, refetch } = useGetPostByIdQuery({
    id: postId,
  });
  const post = data?.getPostById;

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div>
      <PostHeader post={post} />
      <div className="mt-4 text-2xl font-semibold sm:max-w-[80%]">
        {post.title}
      </div>
      {post.imageUrl && (
        <div className="relative mt-4 aspect-video sm:max-w-[75%]">
          <Image
            src={post.imageUrl}
            alt=""
            fill
            className="rounded-lg object-cover"
            unoptimized
          />
        </div>
      )}
      <p className="mt-3 text-[#d0d0d0] sm:max-w-[75%]">{post.content}</p>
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
      <div className="space-y-4">
        <PostActions post={post} refetch={refetch} />
        <CommentPreview post={post} />
      </div>
    </div>
  );
}
