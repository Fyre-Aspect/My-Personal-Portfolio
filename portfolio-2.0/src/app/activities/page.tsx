import Footer from '../../components/Footer'
import SkyscraperRideMount from '../../components/skyscraper/SkyscraperRideMount'
import ExperienceTimeline from '../../components/ExperienceTimeline'
import chrome from '../../components/comic/ComicChrome.module.css'

export default function ActivitiesPage() {
  return (
    <>
      <SkyscraperRideMount />
      <div className={chrome.shell}>
        <main className={chrome.page}>
          <div className={chrome.head}>
            <span className={chrome.tag}>Beyond the classroom</span>
            <h1 className={chrome.title}>Experiences</h1>
            <p className={chrome.subtitle}>
              Jobs, labs, teams, hackathons and volunteering, newest first.{' '}
              <span className={chrome.desktopOnly}>Scroll to climb the tower.</span>
              <span className={chrome.mobileOnly}>Swipe sideways to ride the timeline.</span>
            </p>
          </div>

          <ExperienceTimeline />
        </main>
        <Footer />
      </div>
    </>
  )
}
