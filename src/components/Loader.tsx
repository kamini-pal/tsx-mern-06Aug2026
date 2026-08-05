import "./Loader.css";

interface LoaderProps {
    message?: string;
}

const Loader = ({ message = "Loading Star Wars Characters..." }: LoaderProps) => {
    return (
        <div className="loader-container" role="status" aria-live="polite">
            <div className="spinner-wrapper">
                <div className="spinner" />
            </div>
            <p className="loader-text">{message}</p>
        </div>
    );
};

export default Loader;
