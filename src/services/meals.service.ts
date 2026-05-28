import { endpoints } from "#/constants";
import type { Meal } from "#/types/meal";

export async function fetchMealsByCategory(category: string): Promise<Meal[]> {
    try {
        const response = await fetch(`${endpoints.mealsByCategory(category)}`)
        if (!response.ok) {
            throw new Error("Failed to fetch meals")
        }
        const data: { meals: Meal[] } = await response.json()
        return data.meals
    }
    catch (error) {
        console.error("Error fetching meals:", error)
        return []
    }
}