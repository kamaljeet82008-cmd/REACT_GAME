function CategoryList({
  categories,
  selectedCategory,
  setCategory,
}) {
  return (
    <select
      value={selectedCategory}
      onChange={(e) => setCategory(e.target.value)}
      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white outline-none focus:ring-2 focus:ring-purple-500"
    >
      <option value="">
        -- Select Category --
      </option>

      {categories.map(([key]) => (
        <option key={key} value={key}>
          {key}
        </option>
      ))}
    </select>
  );
}

export default CategoryList;