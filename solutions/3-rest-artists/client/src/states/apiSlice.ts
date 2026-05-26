import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Artist, NewArtist } from "../types";

const BASE_URL = "http://localhost:4000/";

export const artistApi = createApi({
  reducerPath: "artistApi",
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ["Artist"],
  endpoints: (build) => ({
    getArtists: build.query<Artist[], void>({
      query: () => "artists",
      providesTags: ["Artist"],
      // TODO: add alternatives
    }),
    addArist: build.mutation<Artist, NewArtist>({
      query: (artist: NewArtist) => ({
        method: "POST",
        url: "artists",
        body: artist,
      }),
      invalidatesTags: ["Artist"],
    }),
    updateArtist: build.mutation<Artist, { artist: NewArtist; id: number }>({
      query: (data) => ({
        method: "PATCH",
        url: `artists/${data.id}`,
        body: data.artist,
      }),
      invalidatesTags: ["Artist"],
    }),
  }),
});

export const {
  useGetArtistsQuery,
  useAddAristMutation,
  useUpdateArtistMutation,
} = artistApi;
