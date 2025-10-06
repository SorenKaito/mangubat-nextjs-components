import styles from './ProfileCard.module.css';

const ProfileCard = () => {
  return (
    <div className={styles.card}>
      <img
        src="https://fastly.picsum.photos/id/11/3888/2592.jpg?hmac=dkM-BSWi2m7YAH3n-fvvXSzUS4k668DYPBZ6UVoJN10"
        alt="Profile"
        className={styles.image}
      />
      <h3>Earl John Mangubat</h3>
      <p>Age: 19</p>
      <p>I'd like to play video games.</p>
    </div>
  );
};

export default ProfileCard;
