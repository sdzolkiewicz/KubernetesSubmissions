import styles from '../styles/CachedImage.module.css';

const CachedImage = () => {
  return <img className={styles['cached-image']} src={'/api/images'} />;
};

export default CachedImage;
