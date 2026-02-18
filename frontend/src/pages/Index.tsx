import { useEffect, useState } from "react";
import CamperCard from "@/components/CamperCard";

interface Camper {
  id: number;
  name: string;
  username: string;
  emoji: string;
}

interface UsersApiResponse {
  status: string;
  data: Array<{
    id: number;
    name: string;
    email: string;
    username: string;
  }>;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";
const camperEmojis = ["🦕", "🦖", "🦴", "🌋"];

const Index = () => {
  const [campers, setCampers] = useState<Camper[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCampers = async () => {
      try {
        setIsLoading(true);
        setLoadError(null);

        const response = await fetch(`${API_BASE_URL}/api/users`);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const payload: UsersApiResponse = await response.json();
        const dbCampers = payload.data.map((user, index) => ({
          id: user.id,
          name: user.name,
          username: user.username,
          emoji: camperEmojis[index % camperEmojis.length],
        }));

        setCampers(dbCampers);
      } catch (error) {
        setLoadError(error instanceof Error ? error.message : "Unable to load campers");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchCampers();
  }, []);

  const updateUsername = async (id: number, newUsername: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: newUsername }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setCampers((prev) =>
        prev.map((c) => (c.id === id ? { ...c, username: newUsername } : c))
      );
      return true;
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Unable to update username");
      return false;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="py-10 text-center">
        <p className="text-4xl mb-2">🦕</p>
        <h1 className="font-display text-4xl font-bold text-foreground">
          Dino Discovery Camp
        </h1>
        <p className="mt-2 text-muted-foreground text-lg">
          Summer 2026 · Enrolled Campers
        </p>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16 space-y-4">
        {isLoading && <p className="text-center text-muted-foreground">Loading campers...</p>}
        {loadError && (
          <p className="text-center text-destructive">Could not load campers: {loadError}</p>
        )}
        {campers.map((c) => (
          <CamperCard
            key={c.id}
            name={c.name}
            username={c.username}
            emoji={c.emoji}
            onSave={(newUsername) => updateUsername(c.id, newUsername)}
          />
        ))}
      </main>
    </div>
  );
};

export default Index;
