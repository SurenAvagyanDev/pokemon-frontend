"use client";

import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { fetchGames } from "@/api/lib/api";
import { GamesResponse } from "../types/game";

export function useGames(page: number = 1): UseQueryResult<GamesResponse, Error> {
  return useQuery({
    queryKey: ["games", page],
    queryFn: () => fetchGames(page),
  });
}
