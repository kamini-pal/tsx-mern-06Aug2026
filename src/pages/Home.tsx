import { useEffect, useState } from "react";
import { getCharacters } from "../services/api";
import type { Character } from "../types/character";
import CharacterCard from "../components/CharacterCard";
import CharacterModal from "../components/CharacterModal";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import { getSpeciesName } from "../utils/species";
import "../components/SearchFilter.css";
import "../components/CharacterCard.css";

interface HomeProps {
    onLogout?: () => void;
}

const Home = ({ onLogout }: HomeProps) => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

    // Metadata counters
    const [totalCount, setTotalCount] = useState<number>(0);

    // Search and Filter States
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSpecies, setSelectedSpecies] = useState("All");
    const [characterSpecies, setCharacterSpecies] = useState<Record<string, string>>({});

    // Store URLs for next and previous pages from API response
    const [nextUrl, setNextUrl] = useState<string | null>(null);
    const [previousUrl, setPreviousUrl] = useState<string | null>(null);
    const [currentUrl, setCurrentUrl] = useState<string | undefined>(undefined);

    // Calculate current page number from URL
    const pageMatch = currentUrl?.match(/page=(\d+)/);
    const currentPage = pageMatch ? parseInt(pageMatch[1], 10) : 1;

    // Fetch characters by URL (or initial page if no URL is passed)
    const fetchCharacters = (url?: string) => {
        setLoading(true);
        setError("");
        setCurrentUrl(url);

        getCharacters(url)
            .then((data) => {
                setCharacters(data.results);
                setTotalCount(data.count);
                setNextUrl(data.next);
                setPreviousUrl(data.previous);
                setLoading(false);

                // Pre-resolve species names for filtering
                data.results.forEach((char) => {
                    if (char.species && char.species.length > 0) {
                        getSpeciesName(char.species[0])
                            .then((name) => {
                                setCharacterSpecies((prev) => ({ ...prev, [char.name]: name }));
                            })
                            .catch(() => {
                                setCharacterSpecies((prev) => ({ ...prev, [char.name]: "Unknown" }));
                            });
                    } else {
                        setCharacterSpecies((prev) => ({ ...prev, [char.name]: "Unknown" }));
                    }
                });
            })
            .catch(() => {
                setError("Failed to fetch characters.");
                setLoading(false);
            });
    };

    // Load initial characters on component mount
    useEffect(() => {
        fetchCharacters();
    }, []);

    // Handlers for pagination actions
    const handleNext = () => {
        if (nextUrl) {
            fetchCharacters(nextUrl);
        }
    };

    const handlePrevious = () => {
        if (previousUrl) {
            fetchCharacters(previousUrl);
        }
    };

    const openModal = (character: Character) => {
        setSelectedCharacter(character);
    };

    const closeModal = () => {
        setSelectedCharacter(null);
    };

    // Filter characters by search name and species dropdown using already loaded data
    const filteredCharacters = characters.filter((character) => {
        const matchesName = character.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase().trim());

        if (selectedSpecies === "All") {
            return matchesName;
        }

        const species = (characterSpecies[character.name] || (character.species.length === 0 ? "Unknown" : "")).toLowerCase();
        const targetSpecies = selectedSpecies.toLowerCase();

        const matchesSpecies =
            species.includes(targetSpecies) ||
            (targetSpecies === "unknown" && (species === "" || species === "unknown" || character.species.length === 0));

        return matchesName && matchesSpecies;
    });

    // Render loading state with reusable Loader component
    if (loading) {
        return <Loader />;
    }

    // Render improved Error UI with retry capability
    if (error) {
        return (
            <main className="error-container">
                <div className="error-card" role="alert">
                    <span className="error-icon">⚠️</span>
                    <h2 className="error-title">Something went wrong</h2>
                    <p className="error-message">Unable to load Star Wars characters from the galaxy archive.</p>
                    <button
                        className="retry-button"
                        onClick={() => fetchCharacters(currentUrl)}
                        aria-label="Retry loading characters"
                    >
                        <span>Retry Connection</span>
                        <span>↺</span>
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="home-container">
            {/* SaaS Header Section */}
            <header className="page-header">
                <div className="header-top-bar">
                    <div className="header-title-group">
                        <h1 className="page-title">🚀 Star Wars Archive</h1>
                        <p className="page-subtitle">
                            Explore heroes, villains and droids from across the galaxy.
                        </p>
                        <div className="header-badges">
                            <span className="stat-badge">
                                <span>Total Characters:</span>
                                <span className="stat-badge-highlight">{totalCount || characters.length}</span>
                            </span>
                            <span className="stat-badge">
                                <span>Current Page:</span>
                                <span className="stat-badge-highlight">{currentPage}</span>
                            </span>
                        </div>
                    </div>

                    {onLogout && (
                        <button
                            className="logout-button"
                            onClick={onLogout}
                            aria-label="Logout"
                        >
                            <span>Logout</span>
                        </button>
                    )}
                </div>
            </header>

            {/* Floating Glassmorphism Search and Filter Controls */}
            <section className="controls-glass-container" aria-label="Search and filter controls">
                <div className="controls-bar">
                    <SearchBar value={searchTerm} onChange={setSearchTerm} />
                    <Filter selectedSpecies={selectedSpecies} onChange={setSelectedSpecies} />
                </div>
            </section>

            {/* Character Cards Grid or Empty State */}
            {filteredCharacters.length > 0 ? (
                <section className="characters-grid" aria-label="Star Wars characters list">
                    {filteredCharacters.map((character, index) => (
                        <CharacterCard
                            key={character.name}
                            character={character}
                            index={index}
                            onClick={() => openModal(character)}
                        />
                    ))}
                </section>
            ) : (
                <div className="empty-state-card" role="status">
                    <span className="empty-state-icon">🪐</span>
                    <h3 className="empty-state-title">No Characters Found</h3>
                    <p className="empty-state-subtitle">Try another search or adjust your species filter.</p>
                </div>
            )}

            {/* Modern Pagination controls below the character grid */}
            <Pagination
                onPrevious={handlePrevious}
                onNext={handleNext}
                hasPrevious={!!previousUrl}
                hasNext={!!nextUrl}
                currentPage={currentPage}
            />

            {/* Character detail modal */}
            <CharacterModal
                isOpen={!!selectedCharacter}
                onClose={closeModal}
                character={selectedCharacter}
            />
        </main>
    );
};

export default Home;