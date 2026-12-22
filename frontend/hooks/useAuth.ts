import { useMeQuery } from "@/graphql/generated";

export default function useAuth() {
  const { data, isPending } = useMeQuery(
    {},
    {
      retry: false,
      staleTime: 5 * 60_000,
    },
  );

  const user = data?.me ?? null;

  return {
    user,
    isAuthenticated: !!user,
    isPending,
  };
}
