import SearchInput from "./SearchInput";
import SelectField from "./SelectField";
import { categories } from "../data/posts";
import styles from "./Filters.module.css";

// categoryOptions: the options of the category select, including "all"
const categoryOptions = [
  { value: "all", label: "הכל" },
  ...categories.map(category => ({ value: category, label: category })),
];

// sortOptions: the options of the sort select
const sortOptions = [
  { value: "readMinutes", label: "לפי זמן קריאה" },
  { value: "title", label: "לפי כותרת" },
];

// Filters: shows the search field, the category select and the sort select
function Filters({
  searchText,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
}){
  return (
    <div className={styles.filters}>
      <SearchInput value={searchText} onChange={onSearchChange} />
      <SelectField
        label="קטגוריה"
        value={category}
        onChange={onCategoryChange}
        options={categoryOptions}
      />
      <SelectField
        label="מיון"
        value={sortBy}
        onChange={onSortChange}
        options={sortOptions}
      />
    </div>
  );
}

export default Filters;