import { useEffect, useState } from "react";
import axios from "axios";
import Modal from "react-modal";
import { format } from "date-fns";
import type { Character, Homeworld } from "../types/character";
import { getSpeciesColor, getSpeciesName } from "../utils/species";
import "./CharacterModal.css";

Modal.setAppElement("#root");

interface CharacterModalProps {
    isOpen: boolean;
    onClose: () => void;
    character: Character | null;
}

const CharacterModal = ({ isOpen, onClose, character }: CharacterModalProps) => {
    const [homeworld, setHomeworld] = useState<Homeworld | null>(null);
    const [loadingHomeworld, setLoadingHomeworld] = useState<boolean>(false);
    const [homeworldError, setHomeworldError] = useState<string>("");

    const [speciesName, setSpeciesName] = useState<string>("Unknown Species");

    // Fetch homeworld & species information when modal opens
    useEffect(() => {
        if (!isOpen || !character) {
            return;
        }

        let isMounted = true;

        // Fetch Species
        if (character.species && character.species.length > 0) {
            getSpeciesName(character.species[0])
                .then((name) => {
                    if (isMounted) setSpeciesName(name);
                })
                .catch(() => {
                    if (isMounted) setSpeciesName("Unknown Species");
                });
        } else {
            setSpeciesName("Unknown Species");
        }

        // Fetch Homeworld
        if (character.homeworld) {
            setLoadingHomeworld(true);
            setHomeworldError("");
            setHomeworld(null);

            axios
                .get<Homeworld>(character.homeworld)
                .then((response) => {
                    if (isMounted) {
                        setHomeworld(response.data);
                        setLoadingHomeworld(false);
                    }
                })
                .catch(() => {
                    if (isMounted) {
                        setHomeworldError("Unable to load homeworld information.");
                        setLoadingHomeworld(false);
                    }
                });
        }

        return () => {
            isMounted = false;
        };
    }, [isOpen, character]);

    if (!character) return null;

    const formatHeight = (heightStr: string) => {
        const heightInCm = parseFloat(heightStr);
        if (isNaN(heightInCm)) return heightStr;
        return `${(heightInCm / 100).toFixed(2)} m`;
    };

    const formatDate = (dateStr: string) => {
        try {
            return format(new Date(dateStr), "dd-MM-yyyy");
        } catch {
            return dateStr;
        }
    };

    const speciesColor = getSpeciesColor(speciesName);

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            contentLabel={`Details for ${character.name}`}
            className="modal-content"
            overlayClassName="modal-overlay"
            closeTimeoutMS={250}
        >
            {/* Modal Top Header */}
            <div className="modal-header-top">
                <div className="modal-character-identity">
                    <div className="modal-avatar" style={{ borderColor: speciesColor }}>
                        <span>👤</span>
                    </div>
                    <div className="modal-identity-text">
                        <h2 className="modal-character-name">{character.name}</h2>
                        <span
                            className="species-badge modal-badge"
                            style={{
                                backgroundColor: `${speciesColor}18`,
                                color: speciesColor,
                                borderColor: `${speciesColor}40`
                            }}
                        >
                            <span className="species-dot" style={{ backgroundColor: speciesColor }} />
                            {speciesName}
                        </span>
                    </div>
                </div>

                <button
                    className="modal-close-btn"
                    onClick={onClose}
                    aria-label="Close character details modal"
                >
                    &times;
                </button>
            </div>

            <div className="modal-divider" />

            {/* Information Grid: 2 columns on desktop, 1 on mobile */}
            <div className="modal-section-title">Character Attributes</div>
            <div className="modal-info-grid">
                <div className="modal-info-card">
                    <span className="modal-card-icon">📏</span>
                    <div className="modal-card-data">
                        <span className="modal-card-label">Height</span>
                        <span className="modal-card-value">{formatHeight(character.height)}</span>
                    </div>
                </div>

                <div className="modal-info-card">
                    <span className="modal-card-icon">⚖️</span>
                    <div className="modal-card-data">
                        <span className="modal-card-label">Mass</span>
                        <span className="modal-card-value">{character.mass} kg</span>
                    </div>
                </div>

                <div className="modal-info-card">
                    <span className="modal-card-icon">🎂</span>
                    <div className="modal-card-data">
                        <span className="modal-card-label">Birth Year</span>
                        <span className="modal-card-value">{character.birth_year}</span>
                    </div>
                </div>

                <div className="modal-info-card">
                    <span className="modal-card-icon">🎬</span>
                    <div className="modal-card-data">
                        <span className="modal-card-label">Total Films</span>
                        <span className="modal-card-value">{character.films.length} Films</span>
                    </div>
                </div>

                <div className="modal-info-card modal-info-card-span">
                    <span className="modal-card-icon">📅</span>
                    <div className="modal-card-data">
                        <span className="modal-card-label">Created Date</span>
                        <span className="modal-card-value">{formatDate(character.created)}</span>
                    </div>
                </div>
            </div>

            <div className="modal-divider" />

            {/* Homeworld Details Card */}
            <div className="modal-section-title">Homeworld</div>
            <div className="homeworld-container-card">
                {loadingHomeworld && (
                    <div className="homeworld-status-loading">
                        <div className="mini-spinner" />
                        <span>Loading homeworld...</span>
                    </div>
                )}

                {homeworldError && (
                    <p className="homeworld-status-error">{homeworldError}</p>
                )}

                {!loadingHomeworld && !homeworldError && homeworld && (
                    <div className="homeworld-grid">
                        <div className="homeworld-item">
                            <span className="homeworld-label">🪐 Planet</span>
                            <span className="homeworld-val">{homeworld.name}</span>
                        </div>
                        <div className="homeworld-item">
                            <span className="homeworld-label">🏔️ Terrain</span>
                            <span className="homeworld-val">{homeworld.terrain}</span>
                        </div>
                        <div className="homeworld-item">
                            <span className="homeworld-label">🌤️ Climate</span>
                            <span className="homeworld-val">{homeworld.climate}</span>
                        </div>
                        <div className="homeworld-item">
                            <span className="homeworld-label">👥 Residents</span>
                            <span className="homeworld-val">{homeworld.residents.length}</span>
                        </div>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default CharacterModal;
