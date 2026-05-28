import { fetchAllCategories } from '#/services/category.service'
import { useEffect, useState } from 'react'
import CategoryPill from './cards/category-card'

interface ICategoryListProps {
  selectedCategory: string
  setCategory: (category: string) => void
}

export const CategoryList = ({
  selectedCategory,
  setCategory,
}: ICategoryListProps) => {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [showList, setShowList] = useState<boolean>(false)
  useEffect(() => {
    fetchAllCategories().then((data) => {
      setCategories(data?.categories || [])
      setCategory(data?.categories[0].strCategory || '')
      setLoading(false)
    })
  }, [])
  const selectedCategoryPill = categories.find(
    (cat) => cat.strCategory === selectedCategory,
  )
  return (
    <div className="flex gap-5 flex-wrap relative">
      {/* show selected category */}
      {selectedCategoryPill && (
        <CategoryPill
          imageUrl={selectedCategoryPill?.strCategoryThumb || ''}
          name={selectedCategoryPill?.strCategory || ''}
          id={selectedCategoryPill?.idCategory || ''}
          onClick={() => setShowList((prev) => !prev)}
          selected={false}
        />
      )}
      {
        showList &&<div className={`fixed bg-black/50 inset-0 flex items-center `}>
          <div
            className={`mx-auto bg-white/95 flex flex-col p-4 rounded-2xl transition-all delay-100 duration-200 ease-in z-10 ${showList ? 'opacity-100 visible lg:w-1/3 space-y-3' : 'opacity-0 invisible'}`}
          >
            <button
              className="border place-self-center border-gray-200 rounded-full p-2 px-4 text-gray-500"
              onClick={() => setShowList(false)}
            >
              Close
            </button>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 ">
              {categories.map((category) => (
                <CategoryPill
                  key={category.idCategory}
                  imageUrl={category.strCategoryThumb}
                  name={category.strCategory}
                  id={category.idCategory}
                  onClick={(name) => {
                    setCategory(name)
                    setShowList(false)
                  }}
                  selected={selectedCategory === category.strCategory}
                />
              ))}
            </div>
          </div>
        </div>
      }
    </div>
  )
}
