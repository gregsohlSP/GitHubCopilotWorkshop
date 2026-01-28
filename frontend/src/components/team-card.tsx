"use client";

import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Trophy } from "lucide-react";

/**
 * Interface defining the structure of NBA team data
 */
export interface Team {
  id: number;
  name: string;
  city: string;
  conference: "Eastern" | "Western";
}

/**
 * Interface for TeamCard component props
 */
interface TeamCardProps {
  team: Team;
  className?: string;
}

/**
 * TeamCard Component - Displays NBA team information with interactive effects
 * 
 * Features:
 * - Team name and city display
 * - Conference badge with color coding (Eastern: blue, Western: red)
 * - Hover effects with smooth transitions
 * - Responsive design using Tailwind CSS and shadcn/ui
 * 
 * @param {TeamCardProps} props - Team data and optional styling
 * @returns A card component with team details and hover effects
 */
export function TeamCard({ team, className = "" }: TeamCardProps) {
  // Determine conference color scheme
  const isEastern = team.conference === "Eastern";
  const conferenceColor = isEastern
    ? "from-blue-50 to-blue-100 border-blue-300 text-blue-700"
    : "from-red-50 to-red-100 border-red-300 text-red-700";
  
  const accentColor = isEastern ? "blue" : "red";

  return (
    <Card
      className={`
        group relative overflow-hidden transition-all duration-300 ease-in-out
        hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1
        border-2 border-gray-200 hover:border-${accentColor}-400
        bg-white
        ${className}
      `}
    >
      {/* Team Icon Header */}
      <div className={`relative h-32 overflow-hidden bg-gradient-to-br ${isEastern ? 'from-blue-100 to-blue-200' : 'from-red-100 to-red-200'}`}>
        <div className="w-full h-full flex items-center justify-center">
          <Trophy className={`h-16 w-16 ${isEastern ? 'text-blue-500' : 'text-red-500'} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`} />
        </div>
        
        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Conference badge overlay */}
        <div className="absolute top-3 right-3 transform translate-x-20 group-hover:translate-x-0 transition-transform duration-300">
          <Badge className={`bg-gradient-to-r ${conferenceColor} font-semibold px-3 py-1.5 shadow-lg border`}>
            {team.conference}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3 space-y-2">
        {/* Team Name */}
        <h3 className={`text-2xl font-bold text-gray-900 group-hover:text-${accentColor}-600 transition-colors duration-200 line-clamp-1`}>
          {team.name}
        </h3>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        {/* City Information */}
        <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
          <MapPin className={`h-5 w-5 ${isEastern ? 'text-blue-500' : 'text-red-500'} flex-shrink-0 mt-0.5`} />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">City</p>
            <p className="text-sm font-semibold text-gray-900 mt-0.5">{team.city}</p>
          </div>
        </div>

        {/* Conference Display */}
        <div className={`p-3 bg-gradient-to-br ${conferenceColor} rounded-lg hover:shadow-md transition-all duration-200`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">Conference</p>
              <p className={`text-lg font-bold ${isEastern ? 'text-blue-600' : 'text-red-600'} mt-0.5`}>
                {team.conference}
              </p>
            </div>
            <Trophy className={`h-6 w-6 ${isEastern ? 'text-blue-400' : 'text-red-400'}`} />
          </div>
        </div>

        {/* Bottom accent line that animates on hover */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${isEastern ? 'from-blue-500 via-blue-600 to-blue-700' : 'from-red-500 via-red-600 to-red-700'} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
      </CardContent>
    </Card>
  );
}

/**
 * TeamCardSkeleton Component - Loading placeholder for TeamCard
 * Displays animated skeleton while team data is being fetched
 */
export function TeamCardSkeleton() {
  return (
    <Card className="border-2 border-gray-200 overflow-hidden">
      {/* Icon skeleton */}
      <div className="h-32 bg-gray-200 animate-pulse" />
      
      <CardHeader className="pb-3 space-y-2">
        <div className="h-8 bg-gray-200 rounded animate-pulse w-3/4" />
      </CardHeader>
      
      <CardContent className="space-y-3 pt-0">
        {/* City skeleton */}
        <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-lg">
          <div className="h-5 w-5 bg-gray-200 rounded animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-3 bg-gray-200 rounded animate-pulse w-12" />
            <div className="h-4 bg-gray-200 rounded animate-pulse w-32" />
          </div>
        </div>
        
        {/* Conference skeleton */}
        <div className="p-3 bg-gray-100 rounded-lg space-y-2">
          <div className="h-3 bg-gray-200 rounded animate-pulse w-20" />
          <div className="h-6 bg-gray-200 rounded animate-pulse w-24" />
        </div>
      </CardContent>
    </Card>
  );
}
