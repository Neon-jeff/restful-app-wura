interface ICategoryCardProps {
  imageUrl: string
  name: string
  id: string
  onClick?: (name: string) => void
  selected: boolean
}
const CategoryPill = ({
  imageUrl,
  name,
  id,
  onClick,
  selected,
}: ICategoryCardProps) => {
  return (
    <button
      className={`flex gap-2 items-center p-3 px-3 rounded-full border transition justify-center duration-200 ease-in ${selected ? 'border-green-500 bg-green-100' : 'border-gray-200'}`}
      onClick={() => onClick?.(name)}
    >
      <img
        src={imageUrl}
        alt={name}
        className="size-5 object-cover rounded-full"
      />
      <p className="text-center text-sm">{name}</p>
    </button>
  )
}

export default CategoryPill
