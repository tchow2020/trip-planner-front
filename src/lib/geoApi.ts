import axios from "axios";

export const fetchCitySuggestions = async (query: string) => {
    if (query.trim().length < 3) {
        return [];
    }

    try {
        const response = await axios.get(
            `${import.meta.env.VITE_GEO_API_URL}/cities`,
            {
                params: { namePrefix: query },
                headers: {
                    'x-rapidapi-key': import.meta.env.VITE_GEO_API_KEY,
                    'x-rapidapi-host': import.meta.env.VITE_GEO_API_HOST,
                },
            }
        )
        return response.data.data;
    } catch (error) {
        console.error('Error fetching city suggestions:', error);
        return [];
    }

}