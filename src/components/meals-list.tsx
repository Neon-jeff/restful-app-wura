import { fetchMealsByCategory } from '#/services/meals.service'

import { FoodCard } from './cards'
import { useCustomFetch } from '#/hooks/use-fetch'

export const FoodList = ({
  selectedCategory,
}: {
  selectedCategory: string
}) => {
  const {
    data: meals,
    loading
  } = useCustomFetch(() => {
    if (!selectedCategory) return Promise.resolve([]) // Return an empty array if no category is selected
    return fetchMealsByCategory(selectedCategory)
  }, selectedCategory)
  return (
    <div className="grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5">
        {loading && selectedCategory && <p>Loading meals...</p>}
      {meals?.map((meal) => (
        <FoodCard key={meal.idMeal} {...meal} />
      ))}
    </div>
  )
}
