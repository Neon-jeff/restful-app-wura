import {endpoints } from "#/constants"


export const fetchAllCategories = async () => {
    try {
        const response = await fetch(endpoints.allCategories)
        if (!response.ok) {
            throw new Error("Failed to fetch categories")
        }
        const data: {
            categories: Category[]
        } = await response.json()
        return data
    }
    catch (error) {
        console.error("Error fetching categories:", error)
        return null
    }
}