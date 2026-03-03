import { useMemo } from 'react';
import { Planet } from 'queries/planets';
import { FilterOption } from 'components';

interface UsePlanetFilterOptionsReturn {
  terrainOptions: FilterOption<string>[];
  climateOptions: FilterOption<string>[];
}

export const usePlanetFilterOptions = (planets: Planet[] | undefined): UsePlanetFilterOptionsReturn => {
  return useMemo(() => {
    if (!planets || planets.length === 0) {
      return {
        terrainOptions: [{ label: 'All Terrains', val: 'ALL' }],
        climateOptions: [{ label: 'All Climates', val: 'ALL' }]
      };
    }

    const terrainSet = new Set<string>();
    const climateSet = new Set<string>();

    planets.forEach(planet => {
      // Handle comma-separated values (e.g., "desert, mountains")
      const terrains = planet.terrain.split(',').map(t => t.trim());
      const climates = planet.climate.split(',').map(c => c.trim());

      terrains.forEach(t => {
        if (t && t !== 'unknown') {
          // Capitalize first letter of each word for nice UI
          const formatted = t.replace(/\b\w/g, c => c.toUpperCase());
          terrainSet.add(formatted);
        }
      });

      climates.forEach(c => {
        if (c && c !== 'unknown') {
          const formatted = c.replace(/\b\w/g, char => char.toUpperCase());
          climateSet.add(formatted);
        }
      });
    });

    const terrainOptions: FilterOption<string>[] = [
      { label: 'All Terrains', val: 'ALL' },
      ...Array.from(terrainSet).sort().map(t => ({ label: t, val: t }))
    ];

    const climateOptions: FilterOption<string>[] = [
      { label: 'All Climates', val: 'ALL' },
      ...Array.from(climateSet).sort().map(c => ({ label: c, val: c }))
    ];

    return {
      terrainOptions,
      climateOptions
    };
  }, [planets]);
};
