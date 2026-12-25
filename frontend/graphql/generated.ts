import { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
import { useMutation, useQuery, UseMutationOptions, UseQueryOptions } from '@tanstack/react-query';

function fetcher<TData, TVariables>(query: TypedDocumentString<unknown, unknown>, variables?: TVariables) {
  return async (): Promise<TData> => {
    const res = await fetch("/graphql" as string, {
    method: "POST",
    ...({"headers":{"Content-Type":"application/json"}}),
      body: JSON.stringify({ query, variables }),
    });

    const json = await res.json();

    if (json.errors) {
      const { message } = json.errors[0];

      throw new Error(message);
    }

    return json.data;
  }
}
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type SignInInput = {
  password: string;
  username: string;
};

export type SignUpInput = {
  email: string;
  password: string;
  username: string;
};

export type SignInMutationVariables = Exact<{
  data: SignInInput;
}>;


export type SignInMutation = { signIn: boolean };

export type SignOutMutationVariables = Exact<{ [key: string]: never; }>;


export type SignOutMutation = { signOut: boolean };

export type SignUpMutationVariables = Exact<{
  data: SignUpInput;
}>;


export type SignUpMutation = { signUp: boolean };

export type CreatePostLikeMutationVariables = Exact<{
  postId: string;
}>;


export type CreatePostLikeMutation = { createPostLike: boolean };

export type RemovePostLikeMutationVariables = Exact<{
  postId: string;
}>;


export type RemovePostLikeMutation = { removePostLike: boolean };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { me: { username: string, email: string, id: string } };

export type GetAllCommentsByPostQueryVariables = Exact<{
  postId: string;
  limit?: number | null | undefined;
}>;


export type GetAllCommentsByPostQuery = { getAllCommentsByPost: Array<{ id: string, content: string, createdAt: string, user: { username: string } }> };

export type GetAllPostsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllPostsQuery = { getAllPosts: Array<{ id: string, title: string, content: string, imageUrl: string | null, createdAt: string, user: { username: string } | null, publisher: { name: string, imageUrl: string | null } | null }> };

export type GetPostByIdQueryVariables = Exact<{
  id: string;
}>;


export type GetPostByIdQuery = { getPostById: { id: string, content: string, imageUrl: string | null, title: string, commentCount: number, createdAt: string, user: { id: string, username: string } | null, publisher: { id: string, name: string, imageUrl: string | null, link: string } | null, likes: Array<{ user: { id: string } }> } };

export type GetPostsByPublisherQueryVariables = Exact<{
  id: string;
}>;


export type GetPostsByPublisherQuery = { getPostsByPublisher: Array<{ id: string, title: string, content: string, imageUrl: string | null, createdAt: string }> };

export type GetPublisherByIdQueryVariables = Exact<{
  id: string;
}>;


export type GetPublisherByIdQuery = { getPublisherById: { id: string, imageUrl: string | null, bannerUrl: string | null, link: string, name: string } };


export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}

export const SignInDocument = new TypedDocumentString(`
    mutation SignIn($data: SignInInput!) {
  signIn(data: $data)
}
    `);

export const useSignInMutation = <
      TError = Error,
      TContext = unknown
    >(options?: UseMutationOptions<SignInMutation, TError, SignInMutationVariables, TContext>) => {
    
    return useMutation<SignInMutation, TError, SignInMutationVariables, TContext>(
      {
    mutationKey: ['SignIn'],
    mutationFn: (variables?: SignInMutationVariables) => fetcher<SignInMutation, SignInMutationVariables>(SignInDocument, variables)(),
    ...options
  }
    )};

export const SignOutDocument = new TypedDocumentString(`
    mutation SignOut {
  signOut
}
    `);

export const useSignOutMutation = <
      TError = Error,
      TContext = unknown
    >(options?: UseMutationOptions<SignOutMutation, TError, SignOutMutationVariables, TContext>) => {
    
    return useMutation<SignOutMutation, TError, SignOutMutationVariables, TContext>(
      {
    mutationKey: ['SignOut'],
    mutationFn: (variables?: SignOutMutationVariables) => fetcher<SignOutMutation, SignOutMutationVariables>(SignOutDocument, variables)(),
    ...options
  }
    )};

export const SignUpDocument = new TypedDocumentString(`
    mutation SignUp($data: SignUpInput!) {
  signUp(data: $data)
}
    `);

export const useSignUpMutation = <
      TError = Error,
      TContext = unknown
    >(options?: UseMutationOptions<SignUpMutation, TError, SignUpMutationVariables, TContext>) => {
    
    return useMutation<SignUpMutation, TError, SignUpMutationVariables, TContext>(
      {
    mutationKey: ['SignUp'],
    mutationFn: (variables?: SignUpMutationVariables) => fetcher<SignUpMutation, SignUpMutationVariables>(SignUpDocument, variables)(),
    ...options
  }
    )};

export const CreatePostLikeDocument = new TypedDocumentString(`
    mutation CreatePostLike($postId: String!) {
  createPostLike(postId: $postId)
}
    `);

export const useCreatePostLikeMutation = <
      TError = Error,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePostLikeMutation, TError, CreatePostLikeMutationVariables, TContext>) => {
    
    return useMutation<CreatePostLikeMutation, TError, CreatePostLikeMutationVariables, TContext>(
      {
    mutationKey: ['CreatePostLike'],
    mutationFn: (variables?: CreatePostLikeMutationVariables) => fetcher<CreatePostLikeMutation, CreatePostLikeMutationVariables>(CreatePostLikeDocument, variables)(),
    ...options
  }
    )};

export const RemovePostLikeDocument = new TypedDocumentString(`
    mutation RemovePostLike($postId: String!) {
  removePostLike(postId: $postId)
}
    `);

export const useRemovePostLikeMutation = <
      TError = Error,
      TContext = unknown
    >(options?: UseMutationOptions<RemovePostLikeMutation, TError, RemovePostLikeMutationVariables, TContext>) => {
    
    return useMutation<RemovePostLikeMutation, TError, RemovePostLikeMutationVariables, TContext>(
      {
    mutationKey: ['RemovePostLike'],
    mutationFn: (variables?: RemovePostLikeMutationVariables) => fetcher<RemovePostLikeMutation, RemovePostLikeMutationVariables>(RemovePostLikeDocument, variables)(),
    ...options
  }
    )};

export const MeDocument = new TypedDocumentString(`
    query Me {
  me {
    username
    email
    id
  }
}
    `);

export const useMeQuery = <
      TData = MeQuery,
      TError = Error
    >(
      variables?: MeQueryVariables,
      options?: Omit<UseQueryOptions<MeQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<MeQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<MeQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['Me'] : ['Me', variables],
    queryFn: fetcher<MeQuery, MeQueryVariables>(MeDocument, variables),
    ...options
  }
    )};

export const GetAllCommentsByPostDocument = new TypedDocumentString(`
    query GetAllCommentsByPost($postId: String!, $limit: Int) {
  getAllCommentsByPost(postId: $postId, limit: $limit) {
    id
    content
    user {
      username
    }
    createdAt
  }
}
    `);

export const useGetAllCommentsByPostQuery = <
      TData = GetAllCommentsByPostQuery,
      TError = Error
    >(
      variables: GetAllCommentsByPostQueryVariables,
      options?: Omit<UseQueryOptions<GetAllCommentsByPostQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAllCommentsByPostQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAllCommentsByPostQuery, TError, TData>(
      {
    queryKey: ['GetAllCommentsByPost', variables],
    queryFn: fetcher<GetAllCommentsByPostQuery, GetAllCommentsByPostQueryVariables>(GetAllCommentsByPostDocument, variables),
    ...options
  }
    )};

export const GetAllPostsDocument = new TypedDocumentString(`
    query GetAllPosts {
  getAllPosts {
    id
    title
    content
    imageUrl
    user {
      username
    }
    publisher {
      name
      imageUrl
    }
    createdAt
  }
}
    `);

export const useGetAllPostsQuery = <
      TData = GetAllPostsQuery,
      TError = Error
    >(
      variables?: GetAllPostsQueryVariables,
      options?: Omit<UseQueryOptions<GetAllPostsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAllPostsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAllPostsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllPosts'] : ['GetAllPosts', variables],
    queryFn: fetcher<GetAllPostsQuery, GetAllPostsQueryVariables>(GetAllPostsDocument, variables),
    ...options
  }
    )};

export const GetPostByIdDocument = new TypedDocumentString(`
    query GetPostById($id: String!) {
  getPostById(id: $id) {
    id
    user {
      id
      username
    }
    publisher {
      id
      name
      imageUrl
      link
    }
    content
    imageUrl
    title
    likes {
      user {
        id
      }
    }
    commentCount
    createdAt
  }
}
    `);

export const useGetPostByIdQuery = <
      TData = GetPostByIdQuery,
      TError = Error
    >(
      variables: GetPostByIdQueryVariables,
      options?: Omit<UseQueryOptions<GetPostByIdQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetPostByIdQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetPostByIdQuery, TError, TData>(
      {
    queryKey: ['GetPostById', variables],
    queryFn: fetcher<GetPostByIdQuery, GetPostByIdQueryVariables>(GetPostByIdDocument, variables),
    ...options
  }
    )};

export const GetPostsByPublisherDocument = new TypedDocumentString(`
    query GetPostsByPublisher($id: String!) {
  getPostsByPublisher(id: $id) {
    id
    title
    content
    imageUrl
    createdAt
  }
}
    `);

export const useGetPostsByPublisherQuery = <
      TData = GetPostsByPublisherQuery,
      TError = Error
    >(
      variables: GetPostsByPublisherQueryVariables,
      options?: Omit<UseQueryOptions<GetPostsByPublisherQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetPostsByPublisherQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetPostsByPublisherQuery, TError, TData>(
      {
    queryKey: ['GetPostsByPublisher', variables],
    queryFn: fetcher<GetPostsByPublisherQuery, GetPostsByPublisherQueryVariables>(GetPostsByPublisherDocument, variables),
    ...options
  }
    )};

export const GetPublisherByIdDocument = new TypedDocumentString(`
    query GetPublisherById($id: String!) {
  getPublisherById(id: $id) {
    id
    imageUrl
    bannerUrl
    link
    name
  }
}
    `);

export const useGetPublisherByIdQuery = <
      TData = GetPublisherByIdQuery,
      TError = Error
    >(
      variables: GetPublisherByIdQueryVariables,
      options?: Omit<UseQueryOptions<GetPublisherByIdQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetPublisherByIdQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetPublisherByIdQuery, TError, TData>(
      {
    queryKey: ['GetPublisherById', variables],
    queryFn: fetcher<GetPublisherByIdQuery, GetPublisherByIdQueryVariables>(GetPublisherByIdDocument, variables),
    ...options
  }
    )};
