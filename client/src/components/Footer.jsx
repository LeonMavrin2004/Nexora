import styles from "./Footer.module.css";

// Footer: shows the developer's name and the year
function Footer()
{
  return (
    <footer className={styles.footer}>
      <p dir="ltr">Developed by Leon Mavrin, 2026</p>
    </footer>
  )
}

export default Footer