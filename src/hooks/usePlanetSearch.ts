import { useState, useMemo } from 'react';
import { Planet } from 'queries/planets';

interface UsePlanetSearchReturn {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  terrainFilter: string;
  setTerrainFilter: (terrain: string) => void;
  climateFilter: string;
  setClimateFilter: (climate: string) => void;
  filteredPlanets: Planet[];
}

/**
 * A custom hook to handle search state and filter logic for a list of planets.
 * Uses useMemo to prevent unnecessary recalculations of the filtered array
 * on every single render if the query and the planet list haven't changed.
 *
 * NOTE: Debouncing is NOT used here because we are filtering the data array 
 * entirely on the frontend (client-side). If the search query was being sent 
 * to a backend API to perform the filtering, we would absolutely need to debounce 
 * the input to prevent spamming the server with network requests on every keystroke.
 *
 * @param planets The array of Planet objects from the API
 * @returns Search state, setter, and the memoized filtered list of planets
 */
export const usePlanetSearch = (planets: Planet[] | undefined): UsePlanetSearchReturn => {
  const [searchQuery, setSearchQuery] = useState('');
  const [terrainFilter, setTerrainFilter] = useState('ALL');
  const [climateFilter, setClimateFilter] = useState('ALL');

  const filteredPlanets = useMemo(() => {
    if (!planets) return [];
    
    return planets.filter(planet => {
      // 1. Text Search filtering
      const matchesSearch = !searchQuery.trim() || 
        planet.name.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Terrain filtering
      // The terrain input from the hook is Title Case, but API returns lower/mixed
      // We'll normalize both to uppercase for comparison.
      const matchesTerrain = terrainFilter === 'ALL' || 
        planet.terrain.toUpperCase().includes(terrainFilter.toUpperCase());

      // 3. Climate filtering
      const matchesClimate = climateFilter === 'ALL' || 
        planet.climate.toUpperCase().includes(climateFilter.toUpperCase());

      // Only include the planet if ALL criteria are true
      return matchesSearch && matchesTerrain && matchesClimate;
    });
  }, [planets, searchQuery, terrainFilter, climateFilter]);

  return {
    searchQuery,
    setSearchQuery,
    terrainFilter,
    setTerrainFilter,
    climateFilter,
    setClimateFilter,
    filteredPlanets,
  };
};
