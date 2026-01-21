export default {
  mockApi: {
    input: {
      target: "http://localhost:8080/api/openapi.json"
    },
    output: {
      mode: "split",
      client: "react-query",
      target: "src/api/generated/generated.ts",
      schemas: "src/api/generated/model",
      clean: true,
      prettier: true,
      override: {
        mutator: {
          path: "src/api/client.ts",
          name: "api"
        }
      }
    }
  }
};
