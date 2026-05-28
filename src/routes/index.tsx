import { CategoryList, FoodList } from '#/components'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const [category, setCategory] = useState<string>('')
  return (
    <div className="p-8 min-h-screen space-y-10">
      <h1 className="text-4xl font-bold mb-8">Welcome to Pizza-Desert App</h1>
      <CategoryList selectedCategory={category} setCategory={setCategory} />
      <FoodList selectedCategory={category} />
    </div>
  )
}
