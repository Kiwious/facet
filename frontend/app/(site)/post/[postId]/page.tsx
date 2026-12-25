"use client";

import Post from "@/widgets/post/post";
import { useParams } from "next/navigation";

export default function PostPage() {
  const { postId } = useParams<{ postId: string }>();

  return <Post postId={postId} />;
}
