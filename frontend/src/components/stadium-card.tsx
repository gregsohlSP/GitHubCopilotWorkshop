"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Calendar, Building2 } from "lucide-react";

/**
 * Interface defining the structure of stadium data
 */
export interface Stadium {
  id: number;
  name: string;
  team: string;
  location: string;
  capacity: number;
  opened: number;
  imageUrl?: string;
}

/**
 * Interface for StadiumCard component props
 */
interface StadiumCardProps {
  stadium: Stadium;
  className?: string;
}

/**
 * StadiumCard Component - Displays NBA stadium information with interactive effects
 * 
 * Features:
 * - Stadium image with fallback
 * - Team and location information
 * - Capacity and opening year details
 * - Hover effects with smooth transitions
 * - Responsive design
 * 
 * @param {StadiumCardProps} props - Stadium data and optional styling
 * @returns A card component with stadium details and hover effects
 */
export function StadiumCard({ stadium, className = "" }: StadiumCardProps) {
  const [imageError, setImageError] = useState(false);

  // Format capacity with thousands separator
  const formatCapacity = (capacity: number): string => {
    return capacity.toLocaleString();
  };

  // Calculate stadium age
  const calculateAge = (): number => {
    const currentYear = new Date().getFullYear();
    return currentYear - stadium.opened;
  };

  // Validate image URL
  const isValidImageUrl = stadium.imageUrl && stadium.imageUrl.startsWith('https://upload.wikimedia.org/');

  return (
    <Card
      className={`
        group relative overflow-hidden transition-all duration-300 ease-in-out
        hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1
        border-2 border-gray-200 hover:border-blue-400
        bg-white
        ${className}
      `}
    >
      {/* Stadium Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        {isValidImageUrl && !imageError ? (
          <Image
            src={stadium.imageUrl!}
            alt={stadium.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Building2 className="h-16 w-16 text-gray-400" />
          </div>
        )}
        
        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Capacity badge overlay */}
        <div className="absolute top-3 right-3 transform translate-x-20 group-hover:translate-x-0 transition-transform duration-300">
          <Badge className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-1.5 shadow-lg flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" />
            {formatCapacity(stadium.capacity)}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3 space-y-2">
        {/* Stadium Name */}
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-1">
          {stadium.name}
        </h3>
        
        {/* Team Badge */}
        <Badge 
          variant="outline" 
          className="w-fit bg-gradient-to-r from-orange-50 to-orange-100 border-orange-300 text-orange-700 font-semibold hover:from-orange-100 hover:to-orange-200 transition-colors"
        >
          {stadium.team}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        {/* Location Information */}
        <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
          <MapPin className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Location</p>
            <p className="text-sm font-semibold text-gray-900 mt-0.5">{stadium.location}</p>
          </div>
        </div>

        {/* Stadium Details Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Capacity Card */}
          <div className="group/stat relative p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all duration-200 hover:shadow-md">
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-blue-600" />
              <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">Capacity</p>
            </div>
            <p className="text-lg font-bold text-blue-600 transition-transform duration-200 group-hover/stat:scale-105">
              {formatCapacity(stadium.capacity)}
            </p>
          </div>

          {/* Opening Year Card */}
          <div className="group/stat relative p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all duration-200 hover:shadow-md">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="h-4 w-4 text-purple-600" />
              <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">Opened</p>
            </div>
            <p className="text-lg font-bold text-purple-600 transition-transform duration-200 group-hover/stat:scale-105">
              {stadium.opened}
            </p>
            <p className="text-xs text-gray-600 mt-0.5">{calculateAge()} years ago</p>
          </div>
        </div>

        {/* Bottom accent line that animates on hover */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
      </CardContent>
    </Card>
  );
}

/**
 * StadiumCardSkeleton Component - Loading placeholder for StadiumCard
 * Displays animated skeleton while stadium data is being fetched
 */
export function StadiumCardSkeleton() {
  return (
    <Card className="border-2 border-gray-200 overflow-hidden">
      {/* Image skeleton */}
      <div className="h-48 bg-gray-200 animate-pulse" />
      
      <CardHeader className="pb-3 space-y-2">
        <div className="h-6 bg-gray-200 rounded animate-pulse w-3/4" />
        <div className="h-6 w-32 bg-gray-200 rounded animate-pulse" />
      </CardHeader>
      
      <CardContent className="space-y-3 pt-0">
        {/* Location skeleton */}
        <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-lg">
          <div className="h-5 w-5 bg-gray-200 rounded animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-3 bg-gray-200 rounded animate-pulse w-16" />
            <div className="h-4 bg-gray-200 rounded animate-pulse w-32" />
          </div>
        </div>
        
        {/* Details grid skeleton */}
        <div className="grid grid-cols-2 gap-3">
          {[1, 2].map((i) => (
            <div key={i} className="p-3 bg-gray-100 rounded-lg space-y-2">
              <div className="h-3 bg-gray-200 rounded animate-pulse w-16" />
              <div className="h-6 bg-gray-200 rounded animate-pulse w-20" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
