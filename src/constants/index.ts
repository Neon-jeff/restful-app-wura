export const BASE_URL = "https://www.themealdb.com/api/json/v1/1/"

export const endpoints = {
    allCategories : `${BASE_URL}categories.php`,
    mealsByCategory : (category: string) => `${BASE_URL}filter.php?c=${category}`,
}