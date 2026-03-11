"use client";

import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { fetchGame } from "@/api/lib/api";
import { PokemonResponseModel } from "../types/game";

export function useGame(gameId: string, enabled: boolean = true): UseQueryResult<PokemonResponseModel, Error> {
  return useQuery({
    queryKey: ["game", gameId, "pokemon"],
    queryFn: () => fetchGame(gameId),
    enabled: !!gameId && enabled,
  });
}
