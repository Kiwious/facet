import Card from "@/components/ui/card";
import {
  useGetAllCommentsByPostQuery,
  type GetPostByIdQuery,
} from "@/graphql/generated";
import { useEffect, useState } from "react";
import Comment from "./comment";
import Skeleton from "@/components/ui/skeleton";
import { ChevronRight, SquarePen } from "lucide-react";
import CreateCommentForm from "./create-comment-form";

interface Props {
  post: GetPostByIdQuery["getPostById"];
}

export default function CommentPreview({ post }: Props) {
  const { data, isLoading } = useGetAllCommentsByPostQuery({
    postId: post.id,
    limit: 3,
  });
  const comments = data?.getAllCommentsByPost;

  const [currentCommentIndex, setCurrentCommentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentCommentIndex((prev) => prev + 1);
    }, 3_000);
    return () => clearInterval(id);
  }, []);

  const comment = comments?.[currentCommentIndex % comments.length];

  function handlePreviewClick() {
    setIsOpen(!isOpen);
  }

  if (isLoading) {
    return <CommentPreviewSkeleton />;
  }

  return (
    <Card
      role="button"
      onClick={handlePreviewClick}
      className="w-[500px] cursor-pointer rounded-xl p-4"
    >
      {comment && currentCommentIndex <= 3 ? (
        <Comment comment={comment} />
      ) : (
        <CreateCommentForm />
      )}
    </Card>
  );
}

function CommentPreviewSkeleton() {
  return <Skeleton className="h-[65px] w-[500px] rounded-xl" />;
}
