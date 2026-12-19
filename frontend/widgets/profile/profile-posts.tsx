import {
  GetPublisherByIdQuery,
  useGetPostsByPublisherQuery,
} from "@/graphql/generated";
import PostCard from "../home/posts/post-card";

interface Props {
  profile: GetPublisherByIdQuery["getPublisherById"];
}

export default function ProfilePosts({ profile }: Props) {
  const { data } = useGetPostsByPublisherQuery({ id: profile.id });
  const posts = data?.getPostsByPublisher;

  return posts
    ?.slice(0, 20)
    .map((post, i) => <PostCard wide post={post} key={`${post.id}-${i}`} />);
}
