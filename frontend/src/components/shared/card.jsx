import styles from "./card.module.css";

function Card({ title, children, className = "" }) {
  return (
    <article className={`${styles.card} ${className}`.trim()}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.content}>{children}</div>
    </article>
  );
}

export default Card;
