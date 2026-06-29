import styles from './DonorCard.module.css';

function DonorCard({ donor }) {
  return (
    <div className={styles.card}>
      <div className={styles.bloodBadge}>{donor.bloodGroup}</div>
      <h4 className={styles.name}>{donor.name}</h4>
      <div className={styles.details}>
        <p><span>📍</span> {donor.city}</p>
        <p><span>📞</span> {donor.contact}</p>
      </div>
    </div>
  );
}

export default DonorCard;
