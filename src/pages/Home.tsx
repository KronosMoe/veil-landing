import Seo from '@/components/seo'
import VeilLanding from '@/components/landing/veil-landing'

export default function Home() {
  return (
    <>
      <Seo
        title="Veil — Keep the work with the conversation."
        description="Chat, meet, sketch and track tasks together in a Veil Space. Keep decisions, files and people together as the work moves forward."
        path="/"
      />
      <VeilLanding />
    </>
  )
}
