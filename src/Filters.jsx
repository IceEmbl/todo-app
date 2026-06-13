
const Filters = ({ filters, filterState, setFilterState, darkMode, darkFocus, lightFocus }) => {
  
  return (
    <ul className="flex justify-center gap-5">
        {filters.map(filter => (
            <li key={filter} className={`text-sm font-bold ${filter === filterState ? "text-blue-500" : "text-gray-500"}
            ${darkMode ? darkFocus : lightFocus}`} 
            onClick={() => setFilterState(filter)}>
                <button className="cursor-pointer" type="button">
                  {filter}
                </button>
            </li>
          ))}
    </ul>
  )
}

export default Filters