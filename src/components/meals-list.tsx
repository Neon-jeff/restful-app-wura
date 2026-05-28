import { fetchMealsByCategory } from '#/services/meals.service'
import type { Meal } from '#/types/meal'
import { useEffect, useState } from 'react'
import { FoodCard } from './cards'

export const FoodList = ({selectedCategory}: {selectedCategory: string}) => {
  const [meals, setMeals] = useState<Meal[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if(!selectedCategory) return
    fetchMealsByCategory(selectedCategory).then((data) => {
      setMeals(data)
      setLoading(false)
    })
  }, [selectedCategory])
  return (
    <div className='grid grid-cols-4 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5'>
      {meals?.map((meal) => (
        <FoodCard key={meal.idMeal} {...meal} />
      ))}
    </div>
  )
}
