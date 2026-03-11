const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

if (!API_URL) {
  console.warn("NEXT_PUBLIC_API_URL is not set in environment variables");
}

export async function fetchGame(gameId: string) {
  const response = await fetch(`${API_URL}game/${gameId}/pokemon`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch game: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchGames(page: number = 1) {
  const response = await fetch(`${API_URL}game?page=${page}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch games: ${response.statusText}`);
  }

  return response.json();
}
