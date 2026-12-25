import Footer from '../../../components/Footer'
import AchievementGrid from '../../../components/achievements/AchievementGrid'
import { achievements } from '../../../data/achievements'
import chrome from '../../../components/comic/ComicChrome.module.css'

export default function Achievements() {
  return (
    <div className={chrome.shell}>
      <main className={chrome.page}>
        <div className={chrome.head}>
          <span className={chrome.tag}>The trophy case</span>
          <h1 className={chrome.title}>Achievements</h1>
          <p className={chrome.subtitle}>
            Competitions, grants, academics, community work and athletics.{' '}
            <span className={chrome.desktopOnly}>Hover a panel or use the arrow keys.</span>
            <span className={chrome.mobileOnly}>Swipe each row for the full story.</span>
          </p>
          <div className={chrome.hint}>
            <span><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>E</kbd> open link</span>
          </div>
        </div>

        {achievements.map((cat) => (
          <section key={cat.category} className={chrome.section}>
            <h2 className={chrome.sectionTitle}>{cat.category}</h2>
            <p className={chrome.sectionSub}>{cat.description}</p>
            <AchievementGrid category={cat} />
          </section>
        ))}
      </main>
      <Footer />
    </div>
  )
}
