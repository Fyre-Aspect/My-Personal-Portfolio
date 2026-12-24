import styles from './template.module.css'

/* Templates remount on every navigation, so each page fades in over the sky. */
export default function SkyTemplate({ children }: { children: React.ReactNode }) {
  return <div className={styles.page}>{children}</div>
}
