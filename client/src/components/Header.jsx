import styles from "./Header.module.css";

// Header: shows the project name at the top of the page
function Header(){
  return(
    <header className={styles.header}>
      <h1>Nexora</h1>
    </header>
  )
}

export default Header;