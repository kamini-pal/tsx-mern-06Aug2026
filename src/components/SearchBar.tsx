import "./SearchFilter.css";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
    return (
        <div className="search-bar-wrapper">
            <span className="search-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
            </span>
            <input
                type="text"
                className="search-input"
                placeholder="Search characters by name..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                aria-label="Search character by name"
            />
            {value && (
                <button
                    type="button"
                    className="clear-search-btn"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                >
                    &times;
                </button>
            )}
        </div>
    );
};

export default SearchBar;
