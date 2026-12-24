import styles from "./Button.module.css";

// Button: a reusable button; variant="danger" makes it red
function Button({ children, onClick, variant, type = "button" }) {
  const className =
    variant === "danger" ? `${styles.button} ${styles.danger}` : styles.button;

  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;