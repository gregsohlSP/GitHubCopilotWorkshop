import os

# Define paths
teams_dir = r"D:\Source\Tests\GitHubCopilotWorkshop\frontend\src\app\(dashboard)\teams"
page_file = os.path.join(teams_dir, "page.tsx")

# Create directory
os.makedirs(teams_dir, exist_ok=True)
print(f"Created directory: {teams_dir}")

# Create page.tsx
page_content = '''"use client";

import React, { useEffect, useState } from "react";
import { TeamCard, TeamCardSkeleton, Team } from "@/components/team-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { AlertCircle, RefreshCw, Trophy, Search } from "lucide-react";

/**
 * Teams Page Component
 * 
 * Displays a comprehensive view of NBA teams with:
 * - Real-time search by team name or city
 * - Grid layout of team cards organized by conference
 * - Conference filtering and stats
 * - Loading states with skeleton loaders
 * - Error handling with retry functionality
 * - Responsive design for all screen sizes
 * - Real-time data fetching from backend API
 */
export default function TeamsPage() {
  // State management
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedConference, setSelectedConference] = useState<"All" | "Eastern" | "Western">("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // API URL configuration with fallback
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

  /**
   * Fetches team data from the backend API
   * Implements proper error handling and loading states
   */
  const fetchTeams = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/teams`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // Add cache control for fresh data
        cache: 'no-store',
      });

      // Handle HTTP errors
      if (!response.ok) {
        throw new Error(`Failed to fetch teams: ${response.status} ${response.statusText}`);
      }

      const data: Team[] = await response.json();

      // Validate response data
      if (!Array.isArray(data)) {
        throw new Error('Invalid data format received from server');
      }

      setTeams(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      console.error('Error fetching teams:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchTeams();
  }, []);

  /**
   * Filter teams by selected conference and search query
   * Filters by both name and city in real-time as user types
   */
  const filteredTeams = teams.filter(team => {
    // Filter by conference
    const matchesConference = selectedConference === "All" || team.conference === selectedConference;
    
    // Filter by search query (case-insensitive search in name and city)
    const matchesSearch = searchQuery === "" || 
      team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesConference && matchesSearch;
  });

  /**
   * Calculate conference statistics
   */
  const easternCount = teams.filter(t => t.conference === "Eastern").length;
  const westernCount = teams.filter(t => t.conference === "Western").length;

  /**
   * Renders loading state with skeleton cards
   */
  const renderLoadingState = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <TeamCardSkeleton key={i} />
      ))}
    </div>
  );

  /**
   * Renders error state with retry button
   */
  const renderErrorState = () => (
    <Alert variant="destructive" className="border-red-300 bg-red-50">
      <AlertCircle className="h-5 w-5" />
      <AlertTitle className="text-lg font-semibold">Error Loading Teams</AlertTitle>
      <AlertDescription className="mt-2 space-y-3">
        <p className="text-sm">{error}</p>
        <Button
          onClick={fetchTeams}
          variant="outline"
          size="sm"
          className="mt-2 bg-white hover:bg-gray-100"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Retry
        </Button>
      </AlertDescription>
    </Alert>
  );

  /**
   * Renders empty state when no teams are found
   */
  const renderEmptyState = () => {
    // Different message if filtering vs no data
    const isFiltering = searchQuery !== "" || selectedConference !== "All";
    
    return (
      <Alert className="border-blue-300 bg-blue-50">
        <Trophy className="h-5 w-5 text-blue-600" />
        <AlertTitle className="text-lg font-semibold text-blue-900">No Teams Found</AlertTitle>
        <AlertDescription className="text-blue-800">
          {isFiltering 
            ? "No teams match your search criteria. Try adjusting your filters or search query."
            : "No team data is currently available. Please check back later."}
        </AlertDescription>
        {isFiltering && (
          <Button
            onClick={() => {
              setSearchQuery("");
              setSelectedConference("All");
            }}
            variant="outline"
            size="sm"
            className="mt-3 bg-white hover:bg-blue-50"
          >
            Clear Filters
          </Button>
        )}
      </Alert>
    );
  };

  /**
   * Renders the grid of team cards
   */
  const renderTeamsGrid = () => {
    if (filteredTeams.length === 0) {
      return renderEmptyState();
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
        {filteredTeams.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
              <Trophy className="h-10 w-10 text-orange-600" />
              NBA Teams
            </h1>
            <p className="text-gray-600 text-lg">
              Explore all NBA teams across the Eastern and Western conferences
            </p>
          </div>
          
          {/* Search Bar and Filters */}
          {!loading && !error && teams.length > 0 && (
            <div className="space-y-4 pt-2">
              {/* Search Input */}
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by team name or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Conference Filter and Stats */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                {/* Conference Filter Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    onClick={() => setSelectedConference("All")}
                    variant={selectedConference === "All" ? "default" : "outline"}
                    size="sm"
                    className={selectedConference === "All" ? "bg-orange-600 hover:bg-orange-700" : ""}
                  >
                    All Teams ({teams.length})
                  </Button>
                  <Button
                    onClick={() => setSelectedConference("Eastern")}
                    variant={selectedConference === "Eastern" ? "default" : "outline"}
                    size="sm"
                    className={selectedConference === "Eastern" ? "bg-blue-600 hover:bg-blue-700" : "border-blue-300 text-blue-700 hover:bg-blue-50"}
                  >
                    Eastern ({easternCount})
                  </Button>
                  <Button
                    onClick={() => setSelectedConference("Western")}
                    variant={selectedConference === "Western" ? "default" : "outline"}
                    size="sm"
                    className={selectedConference === "Western" ? "bg-red-600 hover:bg-red-700" : "border-red-300 text-red-700 hover:bg-red-50"}
                  >
                    Western ({westernCount})
                  </Button>
                </div>

                {/* Stats Badges */}
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-blue-50 border-blue-300 text-blue-700 font-semibold">
                    Eastern: {easternCount}
                  </Badge>
                  <Badge variant="outline" className="bg-red-50 border-red-300 text-red-700 font-semibold">
                    Western: {westernCount}
                  </Badge>
                </div>
              </div>

              {/* Results count when searching or filtering */}
              {(searchQuery || selectedConference !== "All") && (
                <div className="text-sm text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{filteredTeams.length}</span> of {teams.length} teams
                </div>
              )}
            </div>
          )}
        </div>

        {/* Content Area */}
        <div>
          {loading && renderLoadingState()}
          {error && !loading && renderErrorState()}
          {!loading && !error && renderTeamsGrid()}
        </div>

        {/* Footer Information */}
        {!loading && !error && teams.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center">
              Team information includes name, city, and conference affiliation. 
              {selectedConference !== "All" && ` Showing ${filteredTeams.length} ${selectedConference} Conference team${filteredTeams.length !== 1 ? 's' : ''}.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
'''

with open(page_file, 'w', encoding='utf-8') as f:
    f.write(page_content)

print(f"Created file: {page_file}")
print("Teams page setup complete!")
