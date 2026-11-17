import styles from '../styles/LoadingOverlay.module.css';
import パブ from '/favicon.png';
import ロゴテクスト from '/logoText.png';

function LoadingOverlay() {
  return (
    <div className={styles.おっばれい}>
      <div>
        <img src={パブ} alt="Logo Icon" />
        <img src={ロゴテクスト} alt="Logo Text" />
      </div>
    </div>
  )
}

export default LoadingOverlay