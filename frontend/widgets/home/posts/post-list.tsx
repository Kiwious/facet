"use client";

import { useGetAllPostsQuery } from "@/graphql/generated";
import PostItem from "./post-item";
import PostCategories from "./post-categories";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function PostList() {
  const { data, isLoading, error } = useGetAllPostsQuery(
    {},
    { staleTime: 60_000 },
  );
  const posts = data?.getAllPosts;

  const CATEGORIES = [
    "Alle",
    "Leipzig",
    "Politik",
    "Wirtschaft",
    "Technik",
    "Wissenschaft",
    "Kultur",
    "Sport",
    "Community",
  ];

  const [category, setCategory] = useState(CATEGORIES[0]);
  const [listSize, setListSize] = useState(5);

  function handleChevronClick() {
    setListSize((prev) => (prev += 5));
  }

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <>
      <PostCategories
        category={category}
        categories={CATEGORIES}
        setCategory={setCategory}
      />
      <div className="flex flex-col space-y-2 mt-4">
        {posts?.slice(0, listSize).map((post, i) => (
          <PostItem key={`${post.id}-${i}`} post={post} />
        ))}
      </div>
      <div
        onClick={handleChevronClick}
        role="button"
        className="ml-6 mt-2 flex items-center hover:opacity-60 transition-opacity duration-150 cursor-pointer font-medium"
      >
        5 more posts
        <ChevronDown className="size-5" />
      </div>
    </>
  );
}
