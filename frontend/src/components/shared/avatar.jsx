
import styles from "./avatar.module.css";

function Avatar({ src, name, size = 50 }) {
  return (
    <img
      className={styles.avatar}
      src={src}
      alt={name || "User avatar"}
      width={size}
      height={size}
    />
  );
}

export default Avatar;
