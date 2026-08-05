import axios from "axios";
import type { ApiResponse } from "../types/character";

const BASE_URL = "https://swapi.py4e.com/api";

export const getCharacters = async (
    url: string = `${BASE_URL}/people/`
): Promise<ApiResponse> => {
    const response = await axios.get<ApiResponse>(url);
    return response.data;
};