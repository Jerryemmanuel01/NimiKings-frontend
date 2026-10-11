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
    prepareHeaders: (headers, { getState }) => {
      headers.set("Accept", "application/json");

      // Attach token from state or localStorage
      const state = getState() as { auth?: { accessToken?: string | null } };
      const token =
        state.auth?.accessToken ||
        (typeof window !== "undefined" ? localStorage.getItem("nk_token") : null);

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
  tagTypes: ["Property", "Inspection", "Inquiry", "Auth"],
  endpoints: () => ({}),
});
