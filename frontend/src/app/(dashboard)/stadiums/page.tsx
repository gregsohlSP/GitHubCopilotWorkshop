"use client";

import React, { useEffect, useState } from "react";
import { StadiumCard, StadiumCardSkeleton, Stadium } from "@/components/stadium-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw, Building2 } from "lucide-react";

/**
 * API Response interface for stadiums endpoint
 */
interface StadiumsResponse {
  stadiums: Stadium[];
}

/**
 * Stadiums Page Component
 * 
 * Displays a comprehensive view of NBA stadiums with:
 * - Grid layout of stadium cards
 * - Loading states with skeleton loaders
 * - Error handling with retry functionality
 * - Responsive design for all screen sizes
 * - Real-time data fetching from backend API
 */
export default function StadiumsPage() {
  // State management
  const [stadiums, setStadiums] = useState<Stadium[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // API URL configuration with fallback
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

  /**
   * Fetches stadium data from the backend API
   * Implements proper error handling and loading states
   */
  const fetchStadiums = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/stadiums`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // Add cache control for fresh data
        cache: 'no-store',
      });

      // Handle HTTP errors
      if (!response.ok) {
        throw new Error(`Failed to fetch stadiums: ${response.status} ${response.statusText}`);
      }

      const data: StadiumsResponse = await response.json();

      // Validate response data
      if (!data.stadiums || !Array.isArray(data.stadiums)) {
        throw new Error('Invalid data format received from server');
      }

      setStadiums(data.stadiums);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      console.error('Error fetching stadiums:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchStadiums();
  }, []);

  /**
   * Renders loading state with skeleton cards
   */
  const renderLoadingState = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <StadiumCardSkeleton key={i} />
      ))}
    </div>
  );

  /**
   * Renders error state with retry button
   */
  const renderErrorState = () => (
    <Alert variant="destructive" className="border-red-300 bg-red-50">
      <AlertCircle className="h-5 w-5" />
      <AlertTitle className="text-lg font-semibold">Error Loading Stadiums</AlertTitle>
      <AlertDescription className="mt-2 space-y-3">
        <p className="text-sm">{error}</p>
        <Button
          onClick={fetchStadiums}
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
   * Renders empty state when no stadiums are found
   */
  const renderEmptyState = () => (
    <Alert className="border-blue-300 bg-blue-50">
      <Building2 className="h-5 w-5 text-blue-600" />
      <AlertTitle className="text-lg font-semibold text-blue-900">No Stadiums Found</AlertTitle>
      <AlertDescription className="text-blue-800">
        No stadium data is currently available. Please check back later.
      </AlertDescription>
    </Alert>
  );

  /**
   * Renders the grid of stadium cards
   */
  const renderStadiumsGrid = () => {
    if (stadiums.length === 0) {
      return renderEmptyState();
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
        {stadiums.map((stadium) => (
          <StadiumCard key={stadium.id} stadium={stadium} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
            <Building2 className="h-10 w-10 text-blue-600" />
            NBA Stadiums
          </h1>
          <p className="text-gray-600 text-lg">
            Explore the iconic venues where basketball history is made
          </p>
          
          {/* Stats badge */}
          {!loading && !error && stadiums.length > 0 && (
            <div className="flex items-center gap-2 pt-2">
              <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                {stadiums.length} Stadium{stadiums.length !== 1 ? 's' : ''}
              </div>
            </div>
          )}
        </div>

        {/* Content Area */}
        <div>
          {loading && renderLoadingState()}
          {error && !loading && renderErrorState()}
          {!loading && !error && renderStadiumsGrid()}
        </div>

        {/* Footer Information */}
        {!loading && !error && stadiums.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center">
              Stadium information updated regularly. Data includes capacity, location, and opening year.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
