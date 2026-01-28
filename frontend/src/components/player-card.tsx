"use client";

import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * Interface defining the structure of NBA player statistics
 */
interface PlayerStats {
  pointsPerGame: number;
  assistsPerGame: number;
  reboundsPerGame: number;
}

/**
 * Interface defining the properties for the PlayerCard component
 */
interface PlayerCardProps {
  id: number;
  name: string;
  team: string;
  position: string;
  height: string;
  weight: string;
  birthDate: string;
  stats: PlayerStats;
  className?: string;
}

/**
 * PlayerCard Component - Displays NBA player information with statistics
 * Features interactive hover effects and organized stat display
 * 
 * @param {PlayerCardProps} props - Player information and optional styling
 * @returns A card component with player details and statistics
 */
export function PlayerCard({
  name,
  team,
  position,
  height,
  weight,
  birthDate,
  stats,
  className = "",
}: PlayerCardProps) {
  // Calculate player age from birth date
  const calculateAge = (birthDate: string): number => {
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const age = calculateAge(birthDate);

  // Get position color for badge styling
  const getPositionColor = (position: string): string => {
    const positionLower = position.toLowerCase();
    if (positionLower.includes("guard")) return "bg-blue-500 hover:bg-blue-600";
    if (positionLower.includes("forward")) return "bg-green-500 hover:bg-green-600";
    if (positionLower.includes("center")) return "bg-purple-500 hover:bg-purple-600";
    return "bg-gray-500 hover:bg-gray-600";
  };

  return (
    <Card
      className={`
        relative overflow-hidden transition-all duration-300 ease-in-out
        hover:shadow-2xl hover:scale-105 hover:-translate-y-2
        border-2 border-gray-200 hover:border-blue-400
        bg-gradient-to-br from-white to-gray-50
        ${className}
      `}
    >
      {/* Decorative background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
      
      <CardHeader className="relative pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            {/* Player Name */}
            <h3 className="text-2xl font-bold text-gray-900 truncate mb-1 transition-colors duration-200 group-hover:text-blue-600">
              {name}
            </h3>
            {/* Team Name */}
            <p className="text-sm font-medium text-gray-600 truncate">
              {team}
            </p>
          </div>
          
          {/* Position Badge */}
          <Badge 
            className={`${getPositionColor(position)} text-white font-semibold px-3 py-1 transition-all duration-200`}
          >
            {position}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-4">
        {/* Physical Stats Section */}
        <div className="grid grid-cols-3 gap-3 p-3 bg-gray-100 rounded-lg transition-colors duration-200 hover:bg-gray-200">
          <div className="text-center">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">Height</p>
            <p className="text-sm font-bold text-gray-900">{height}</p>
          </div>
          <div className="text-center border-x border-gray-300">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">Weight</p>
            <p className="text-sm font-bold text-gray-900">{weight}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">Age</p>
            <p className="text-sm font-bold text-gray-900">{age} yrs</p>
          </div>
        </div>

        {/* Performance Stats Section */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2">
            <span className="w-1 h-4 bg-blue-500 rounded-full"></span>
            Season Averages
          </h4>
          
          <div className="grid grid-cols-3 gap-3">
            {/* Points Per Game */}
            <div className="group relative p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg transition-all duration-200 hover:from-orange-100 hover:to-orange-200 hover:shadow-md">
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600 transition-transform duration-200 group-hover:scale-110">
                  {stats.pointsPerGame.toFixed(1)}
                </p>
                <p className="text-xs text-gray-600 font-medium mt-1">PPG</p>
              </div>
              {/* Tooltip effect */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                Points Per Game
              </div>
            </div>

            {/* Rebounds Per Game */}
            <div className="group relative p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg transition-all duration-200 hover:from-blue-100 hover:to-blue-200 hover:shadow-md">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600 transition-transform duration-200 group-hover:scale-110">
                  {stats.reboundsPerGame.toFixed(1)}
                </p>
                <p className="text-xs text-gray-600 font-medium mt-1">RPG</p>
              </div>
              {/* Tooltip effect */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                Rebounds Per Game
              </div>
            </div>

            {/* Assists Per Game */}
            <div className="group relative p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-lg transition-all duration-200 hover:from-green-100 hover:to-green-200 hover:shadow-md">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600 transition-transform duration-200 group-hover:scale-110">
                  {stats.assistsPerGame.toFixed(1)}
                </p>
                <p className="text-xs text-gray-600 font-medium mt-1">APG</p>
              </div>
              {/* Tooltip effect */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                Assists Per Game
              </div>
            </div>
          </div>
        </div>

        {/* Bottom accent line that animates on hover */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
      </CardContent>
    </Card>
  );
}

/**
 * PlayerCardSkeleton Component - Loading placeholder for PlayerCard
 * Displays animated skeleton while player data is being fetched
 */
export function PlayerCardSkeleton() {
  return (
    <Card className="border-2 border-gray-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 space-y-2">
            <div className="h-7 bg-gray-200 rounded animate-pulse w-3/4" />
            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2" />
          </div>
          <div className="h-7 w-20 bg-gray-200 rounded animate-pulse" />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3 p-3 bg-gray-100 rounded-lg">
          {[1, 2, 3].map((i) => (
            <div key={i} className="text-center space-y-2">
              <div className="h-3 bg-gray-200 rounded animate-pulse mx-auto w-12" />
              <div className="h-4 bg-gray-200 rounded animate-pulse mx-auto w-16" />
            </div>
          ))}
        </div>
        
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-32" />
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-3 bg-gray-100 rounded-lg">
                <div className="h-8 bg-gray-200 rounded animate-pulse mx-auto w-12 mb-2" />
                <div className="h-3 bg-gray-200 rounded animate-pulse mx-auto w-8" />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
