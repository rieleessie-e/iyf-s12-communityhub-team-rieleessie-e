
import styles from "./modal.module.css";

function Modal({ title, children, onClose }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>{title}</h2>
          <button className={styles.closeButton} onClick={onClose}>
            Close
          </button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}

export default Modal;
