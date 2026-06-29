import styles from './Alert.module.css';

function Alert({ type = 'info', message, onClose }) {
  if (!message) return null;

  return (
    <div className={`${styles.alert} ${styles[type]}`} role="alert">
      <span>{message}</span>
      {onClose && (
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ×
        </button>
      )}
    </div>
  );
}

export default Alert;
