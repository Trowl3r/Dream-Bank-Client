import axios from "axios";

export const apiClient = axios.create();

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    if (token && config.headers) {
      config.headers.set(
        "Authorization",
        `Bearer ${token}`,
      );
    }
  }

  return config;
});

// Used for orval to use the interceptor with attaching the bearer token
export const api = async ({
  url,
  method,
  data,
  headers,
// biome-ignore lint/suspicious/noExplicitAny: Used props for orval. Simpler then using overwritten function.
}: any) => {
  const res = await apiClient.request({
    url,
    method,
    data,
    headers,
  });
  return res.data;
};
