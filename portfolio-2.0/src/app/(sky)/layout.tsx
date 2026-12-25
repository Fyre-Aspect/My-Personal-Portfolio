import SkyBackdropMount from '../../components/sky3d/SkyBackdropMount'

/* Projects, achievements and contact share one sky. Keeping it in the layout
   means it stays mounted (and keeps drifting) while the pages change over it. */
export default function SkyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkyBackdropMount />
      {children}
    </>
  )
}
