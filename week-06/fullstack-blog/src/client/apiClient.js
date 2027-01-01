// Lessons 141-142 - HTTP Clients Overview + Axios Setup
// Fetch vs Axios: Axios adds instances with baseURL, interceptors,
// automatic JSON transform, timeout and clearer error objects.
// Frontend half of the integration (Lessons 138-140): one configured
// Axios instance for the whole app instead of scattered fetch calls.
import axios from "axios";

export function createApiClient(baseURL = process.env.API_BASE_URL || "http://localhost:3000/api") {
  const client = axios.create({
    baseURL,
    timeout: 5000,
    headers: { "Content-Type": "application/json" },
  });

  client.interceptors.request.use((config) => {
    config.headers["X-Client"] = "fullstack-blog-practice";
    return config;
  });

  client.interceptors.response.use(
    (response) => response.data?.data ?? response.data,
    (error) => {
      const status = error.response?.status;
      const message = error.response?.data?.error || error.message;
      const err = new Error(message);
      err.status = status;
      return Promise.reject(err);
    }
  );

  return {
    client,
    fetchPosts: (params) => client.get("/posts", { params }),
    fetchPost: (slug) => client.get(`/posts/${slug}`),
    createPost: (payload) => client.post("/posts", payload),
    fetchCategoryStats: () => client.get("/posts/stats/by-category"),
    fetchTopTags: () => client.get("/posts/stats/top-tags"),
    fetchTopAuthors: () => client.get("/posts/stats/top-authors"),
  };
}
export default createApiClient;
