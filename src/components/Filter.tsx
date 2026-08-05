import "./SearchFilter.css";

interface FilterProps {
    selectedSpecies: string;
    onChange: (species: string) => void;
}

const SPECIES_OPTIONS = [
    "All",
    "Human",
    "Droid",
    "Wookiee",
    "Rodian",
    "Hutt",
    "Unknown"
];

const Filter = ({ selectedSpecies, onChange }: FilterProps) => {
    return (
        <div className="filter-wrapper">
            <select
                className="filter-select"
                value={selectedSpecies}
                onChange={(e) => onChange(e.target.value)}
                aria-label="Filter by species"
            >
                {SPECIES_OPTIONS.map((species) => (
                    <option key={species} value={species}>
                        {species === "All" ? "All Species" : `${species}`}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Filter;
