import axios from "axios";

// In-memory cache to store species data by URL
const speciesCache: Record<string, string> = {};

/**
 * Maps species names to corresponding SaaS palette colors.
 * Human -> Blue, Droid -> Green, Wookiee -> Brown, Rodian -> Orange, Hutt -> Purple, Unknown -> Gray
 */
export const getSpeciesColor = (speciesName: string): string => {
    const name = speciesName.trim().toLowerCase();

    switch (name) {
        case "human":
            return "#2563eb"; // Blue
        case "droid":
            return "#10b981"; // Emerald Green
        case "wookiee":
        case "wookie":
            return "#92400e"; // Warm Brown
        case "rodian":
            return "#ea580c"; // Orange
        case "hutt":
            return "#9333ea"; // Purple
        case "unknown":
        case "unknown species":
        default:
            return "#64748b"; // Slate Gray
    }
};

/**
 * Fetches species name from API with in-memory caching.
 */
export const getSpeciesName = async (url: string): Promise<string> => {
    // Return cached result if already fetched
    if (speciesCache[url]) {
        return speciesCache[url];
    }

    // Fetch species details from SWAPI
    const response = await axios.get<{ name: string }>(url);
    const name = response.data.name;

    // Cache the result
    speciesCache[url] = name;
    return name;
};
