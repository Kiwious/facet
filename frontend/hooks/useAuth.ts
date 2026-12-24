import { useMeQuery } from "@/graphql/generated";

export default function useAuth() {
  const { data, error, isPending } = useMeQuery(
    {},
    {
      retry: false,
      staleTime: 5 * 60_000,
    },
  );

  const user =
    error?.message === "Unauthorized" ? null : (data?.me ?? null);

  return {
    user,
    isAuthenticated: !!user,
    isPending,
  };
}
