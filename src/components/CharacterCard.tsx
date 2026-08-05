import { useEffect, useState, type KeyboardEvent } from "react";
import type { Character } from "../types/character";
import { getSpeciesColor, getSpeciesName } from "../utils/species";
import "./CharacterCard.css";

interface CharacterCardProps {
    character: Character;
    index: number;
    onClick?: () => void;
}

const CharacterCard = ({ character, index, onClick }: CharacterCardProps) => {
    const [speciesName, setSpeciesName] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);

    const imageUrl = `https://picsum.photos/400/300?random=${index + 1}`;

    // Fetch species information for the character
    useEffect(() => {
        let isMounted = true;

        if (!character.species || character.species.length === 0) {
            setSpeciesName("Unknown Species");
            setLoading(false);
            return;
        }

        const speciesUrl = character.species[0];
        setLoading(true);

        getSpeciesName(speciesUrl)
            .then((name) => {
                if (isMounted) {
                    setSpeciesName(name);
                    setLoading(false);
                }
            })
            .catch(() => {
                if (isMounted) {
                    setSpeciesName("Unknown Species");
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [character.species]);

    // Handle Enter and Space keypress for keyboard accessibility
    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.();
        }
    };

    const formatHeight = (heightStr: string) => {
        const heightInCm = parseFloat(heightStr);
        if (isNaN(heightInCm)) return heightStr;
        return `${(heightInCm / 100).toFixed(2)} m`;
    };

    // Species color mapping
    const speciesColor = getSpeciesColor(loading ? "Unknown" : speciesName);

    return (
        <div
            className="character-card"
            onClick={onClick}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-label={`View details for ${character.name}`}
        >
            {/* Top Color Strip */}
            <div
                className="card-color-strip"
                style={{ backgroundColor: speciesColor }}
            />

            <div className="card-content">
                {/* Large Rounded Image */}
                <div className="card-image-wrapper">
                    <img
                        src={imageUrl}
                        alt={`Photo of ${character.name}`}
                        className="character-image"
                        loading="lazy"
                    />
                </div>

                {/* Character Name & Species Badge */}
                <div className="card-header">
                    <h3 className="character-name">{character.name}</h3>
                    <span
                        className="species-badge"
                        style={{
                            backgroundColor: `${speciesColor}18`,
                            color: speciesColor,
                            borderColor: `${speciesColor}40`
                        }}
                    >
                        <span
                            className="species-dot"
                            style={{ backgroundColor: speciesColor }}
                        />
                        {loading ? "Loading..." : speciesName}
                    </span>
                </div>

                {/* Divider */}
                <div className="card-divider" />

                {/* Two Information Cards */}
                <div className="card-stats-grid">
                    <div className="stat-card">
                        <span className="stat-icon">📏</span>
                        <div className="stat-info">
                            <span className="stat-label">Height</span>
                            <span className="stat-value">{formatHeight(character.height)}</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <span className="stat-icon">🎬</span>
                        <div className="stat-info">
                            <span className="stat-label">Films</span>
                            <span className="stat-value">{character.films.length} {character.films.length === 1 ? "Film" : "Films"}</span>
                        </div>
                    </div>
                </div>

                {/* View Details Button */}
                <div className="card-footer">
                    <button
                        type="button"
                        className="view-details-btn"
                        style={{ "--btn-accent": speciesColor } as React.CSSProperties}
                        tabIndex={-1}
                    >
                        <span>View Details</span>
                        <span className="arrow-icon">→</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CharacterCard;
