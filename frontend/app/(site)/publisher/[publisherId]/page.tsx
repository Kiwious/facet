"use client";

import { useGetPublisherByIdQuery } from "@/graphql/generated";
import Profile from "@/widgets/profile/profile";
import { useParams } from "next/navigation";

export default function PublisherPage() {
  const { publisherId } = useParams<{ publisherId: string }>();
  const { data, isLoading, error } = useGetPublisherByIdQuery({
    id: publisherId,
  });
  const publisher = data?.getPublisherById;

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  if (!publisher) {
    return <div>Publisher not found</div>;
  }

  return <Profile profile={publisher} />;
}
