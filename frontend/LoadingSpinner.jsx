import styles from './LoadingSpinner.module.css';

function LoadingSpinner({ size = 'medium' }) {
  return (
    <div className={`${styles.spinner} ${styles[size]}`} role="status" aria-label="Loading">
      <div className={styles.circle}></div>
    </div>
  );
}

export default LoadingSpinner;
