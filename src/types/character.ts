// Character type definitions


export interface Character {
    name: string;
    height: string;
    mass: string;
    birth_year: string;
    created: string;
    films: string[];
    homeworld: string;
    species: string[];
}

export interface Homeworld {
    name: string;
    terrain: string;
    climate: string;
    residents: string[];
}

export interface ApiResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Character[];
}