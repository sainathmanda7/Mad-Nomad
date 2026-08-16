import { Navbar } from '@/components/mad-nomad/navbar'
import { Hero } from '@/components/mad-nomad/hero/Hero'
import { Stamps } from '@/components/mad-nomad/stamps'
import { BungalowStory } from '@/components/mad-nomad/story'
import { Gallery } from '@/components/mad-nomad/gallery'
import { Location } from '@/components/mad-nomad/location'
import { Postcard } from '@/components/mad-nomad/postcard'
import { CtaFooter } from '@/components/mad-nomad/cta-footer'
import { LuggageTag } from '@/components/mad-nomad/luggage-tag'

export default function Page() {
  return (
    <main className="bg-mist">
      <Navbar />
      <Hero />
      <Stamps />
      <BungalowStory />
      <Gallery />
      <Location />
      <Postcard />
      <CtaFooter />
      <LuggageTag />
    </main>
  )
}
