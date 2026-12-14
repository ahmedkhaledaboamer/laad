import { Suspense, lazy } from 'react'
import Hero from '../components/sections/Hero'
import Ways from '../components/sections/Ways'

// Sections below the first screen render right after the hero, in a separate chunk.
const HomeRest = lazy(() => import('./HomeRest'))

/**
 * The home page reads as a journey: imagine → choose a way to start → see the tools →
 * explore concepts → look at the details → meet the people → start.
 */
export default function Home() {
  return (
    <>
      {/* The hero stays pinned underneath while these sections slide over it */}
      <div className="relative">
        <Hero />
        <div className="relative z-10 shadow-[0_-40px_80px_-20px_rgba(0,0,0,0.6)]">
          <Ways />
        </div>
      </div>
      <Suspense fallback={<div className="min-h-[200svh] bg-paper" />}>
        <HomeRest />
      </Suspense>
    </>
  )
}
