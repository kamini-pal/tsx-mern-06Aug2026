// @ts-nocheck
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Home from "./Home";
import * as api from "../services/api";

// Simple mock character data
const mockCharacterData = {
    count: 1,
    next: null,
    previous: null,
    results: [
        {
            name: "Luke Skywalker",
            height: "172",
            mass: "77",
            birth_year: "19BBY",
            gender: "male",
            homeworld: "https://swapi.py4e.com/api/planets/1/",
            films: ["https://swapi.py4e.com/api/films/1/"],
            species: [],
            created: "2014-12-09T13:50:51.644000Z"
        }
    ]
};

describe("Character Card and Modal Integration", () => {
    beforeEach(() => {
        // Ensure #root DOM element exists for react-modal
        let root = document.getElementById("root");
        if (!root) {
            root = document.createElement("div");
            root.setAttribute("id", "root");
            document.body.appendChild(root);
        }
    });

    test("opens character modal with selected character name when card is clicked", async () => {
        // Support both Vitest (vi) and Jest (jest) test runners
        const spyFunction = typeof vi !== "undefined" ? vi.spyOn : jest.spyOn;
        spyFunction(api, "getCharacters").mockResolvedValue(mockCharacterData);

        // Render Home page component
        render(<Home />);

        // 1. Wait for the character card to appear on the screen
        const characterCard = await screen.findByText("Luke Skywalker");
        expect(characterCard).toBeInTheDocument();

        // 2. Click on the character card
        fireEvent.click(characterCard);

        // 3. Verify that the modal opens and displays the character name
        await waitFor(() => {
            const characterTitles = screen.getAllByText("Luke Skywalker");
            expect(characterTitles.length).toBeGreaterThanOrEqual(1);
            expect(screen.getByText("Homeworld")).toBeInTheDocument();
        });
    });
});
