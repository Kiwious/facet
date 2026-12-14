import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "../backend/src/schema.gql",
  documents: ["graphql/**/*.graphql"],
  generates: {
    "graphql/generated.ts": {
      plugins: ["typescript-operations", "typescript-react-query"],
      config: {
        reactQueryVersion: 5,
        errorType: "Error",
        scalars: { DateTime: "string" },
        fetcher: {
          // wird als Code eingesetzt, daher die doppelten Anführungszeichen
          endpoint: '"/graphql"',
          fetchParams: { headers: { "Content-Type": "application/json" } },
        },
      },
    },
  },
};
export default config;