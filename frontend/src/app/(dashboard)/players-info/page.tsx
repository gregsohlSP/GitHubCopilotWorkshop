"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, User, Weight, Ruler } from "lucide-react";

/**
 * Player interface matching the backend API response
 * Contains essential player information from the NBA database
 */
interface Player {
  id: number;
  name: string;
  team: string;
  weight: string;
  height: string;
  position: string;
}

/**
 * Players Info Page Component
 * 
 * Fetches and displays NBA player information from the backend API.
 * Features:
 * - Real-time data fetching from Flask backend
 * - Loading state with skeleton placeholders
 * - Error handling with user-friendly error messages
 * - Responsive card layout using Tailwind CSS
 * - Clean UI with shadcn/ui components
 */
export default function PlayersInfoPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Backend API URL - configured for local development
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

  /**
   * Fetch player data from backend API
   * Implements proper error handling and loading states
   */
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_URL}/api/player-info`);

        // Handle HTTP errors
        if (!response.ok) {
          throw new Error(
            `Failed to fetch player data: ${response.status} ${response.statusText}`
          );
        }

        const data = await response.json();

        // Validate response data
        if (!Array.isArray(data)) {
          throw new Error("Invalid data format received from server");
        }

        setPlayers(data);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "An unexpected error occurred";
        setError(errorMessage);
        console.error("Error fetching players:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayers();
  }, [API_URL]);

  /**
   * Loading State Component
   * Displays skeleton cards while data is being fetched
   */
  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">NBA Players Information</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <Card key={index} className="w-full">
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2 mt-2" />
              </CardHeader>
              <CardContent className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  /**
   * Error State Component
   * Displays user-friendly error message with retry suggestion
   */
  if (error) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">NBA Players Information</h1>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error Loading Players</AlertTitle>
          <AlertDescription>
            {error}
            <br />
            <span className="text-sm mt-2 block">
              Please ensure the backend server is running on {API_URL}
            </span>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  /**
   * Empty State Component
   * Displays message when no players are available
   */
  if (players.length === 0) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">NBA Players Information</h1>
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>No Players Found</AlertTitle>
          <AlertDescription>
            There are currently no players in the database.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  /**
   * Success State Component
   * Displays player data in responsive card grid
   */
  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">NBA Players Information</h1>
        <p className="text-muted-foreground">
          Displaying {players.length} player{players.length !== 1 ? "s" : ""} from the NBA database
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.map((player) => (
          <Card
            key={player.id}
            className="w-full hover:shadow-lg transition-shadow duration-200"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl font-bold">
                    {player.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {player.team}
                  </p>
                </div>
                <Badge variant="secondary" className="ml-2">
                  #{player.id}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              {/* Position */}
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Position:</span>
                <Badge variant="outline">{player.position}</Badge>
              </div>

              {/* Height */}
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Height:</span>
                <span className="text-sm text-muted-foreground">
                  {player.height}
                </span>
              </div>

              {/* Weight */}
              <div className="flex items-center gap-2">
                <Weight className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Weight:</span>
                <span className="text-sm text-muted-foreground">
                  {player.weight}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
