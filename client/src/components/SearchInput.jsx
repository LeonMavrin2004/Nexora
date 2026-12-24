import styles from "./SearchInput.module.css";

// SearchInput: a controlled text field for searching posts by title
function SearchInput({ value, onChange }) {
  return (
    <label className={styles.field}>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default SearchInput;