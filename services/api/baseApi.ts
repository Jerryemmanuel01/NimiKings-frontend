import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const getBaseUrl = (): string => {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";
  }
  return process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: getBaseUrl(),
    prepareHeaders: (headers) => {
      // In subsequent phases, auth token from secure session / cookie can be attached here.
      headers.set("Accept", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Property", "Inspection", "Inquiry", "Auth"],
  endpoints: () => ({}),
});
