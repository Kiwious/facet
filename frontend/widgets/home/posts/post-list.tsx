"use client";

import { useGetAllPostsQuery } from "@/graphql/generated";
import PostCard from "./post-card";
import PostItem from "./post-item";
import PostCategories from "./post-categories";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

// One block: 5 inline posts, 2 cards, 1 wide post
const BLOCK_SIZE = 8;

export default function PostList() {
  const { data, isLoading, error } = useGetAllPostsQuery(
    {},
    { staleTime: 60_000 },
  );
  const posts = data?.getAllPosts ?? [];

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
  const [blockCount, setBlockCount] = useState(1);

  function handleChevronClick() {
    setBlockCount((prev) => prev + 1);
  }

  const blocks = [];
  for (let i = 0; i < posts.length; i += BLOCK_SIZE) {
    blocks.push(posts.slice(i, i + BLOCK_SIZE));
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
      <div className="mt-4 divide-y divide-white/10">
        {blocks.slice(0, blockCount).map((block) => (
          <section key={block[0].id} className="space-y-6 py-6 first:pt-0">
            <div className="flex flex-col space-y-2">
              {block.slice(0, 5).map((post) => (
                <PostItem key={post.id} post={post} />
              ))}
            </div>
            {block.length > 5 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {block.slice(5, 7).map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
            {block[7] && <PostCard post={block[7]} wide />}
          </section>
        ))}
      </div>
      {blockCount < blocks.length && (
        <button
          type="button"
          onClick={handleChevronClick}
          className="ml-6 mt-2 flex items-center cursor-pointer font-medium"
        >
          More posts
          <ChevronDown className="size-5" />
        </button>
      )}
    </>
  );
}
