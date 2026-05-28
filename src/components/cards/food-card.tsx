import type { Meal } from '#/types/meal'

export const FoodCard = ({
  strArea,
  strCountry,
  strMeal,
  strMealThumb,
}: Meal) => {
  return (
    <div className="flex flex-col gap-4 ">
      <img
        src={strMealThumb}
        alt={strMeal}
        className="h-[20vh] object-cover rounded-md"
      />
      <div>
        <p className="font-bold text-base">{strMeal}</p>
        <p className="text-sm text-gray-500">{strArea} - {strCountry}</p>
      </div>
    </div>
  )
}
