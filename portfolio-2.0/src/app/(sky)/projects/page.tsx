import Footer from '../../../components/Footer'
import ProjectGrid from '../../../components/projects/ProjectGrid'
import chrome from '../../../components/comic/ComicChrome.module.css'

export default function ProjectsPage() {
  return (
    <div className={chrome.shell}>
      <main className={chrome.page}>
        <div className={chrome.head}>
          <span className={chrome.tag}>The lineup</span>
          <h1 className={chrome.title}>Projects</h1>
          <p className={chrome.subtitle}>
            <span className={chrome.desktopOnly}>
              Hover a panel or move with the arrow keys, then hit the shown keys
              to open it up.
            </span>
            <span className={chrome.mobileOnly}>
              Swipe through everything I&apos;ve built, one card at a time.
            </span>
          </p>
          <div className={chrome.hint}>
            <span><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>E</kbd> demo</span>
            <span><kbd>Q</kbd> code</span>
            <span><kbd>X</kbd> video</span>
          </div>
        </div>

        <ProjectGrid />

        <div className={chrome.cta}>
          <h2>Want to see more?</h2>
          <p>My GitHub has the smaller builds and experiments that didn&apos;t make this page.</p>
          <a href="https://github.com/Fyre-Aspect" target="_blank" rel="noopener noreferrer" className="glassBtn accent">
            View more on GitHub →
          </a>
        </div>
      </main>
      <Footer />
    </div>
  )
}
