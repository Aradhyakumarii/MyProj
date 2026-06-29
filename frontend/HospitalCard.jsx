import styles from './HospitalCard.module.css';

function HospitalCard({ hospital }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>🏥</div>
      <h4 className={styles.name}>{hospital.name}</h4>
      <div className={styles.details}>
        <p><span>📍</span> {hospital.city}</p>
        <p><span>📞</span> {hospital.contact}</p>
      </div>
    </div>
  );
}

export default HospitalCard;
