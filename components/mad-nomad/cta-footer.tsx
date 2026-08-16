'use client'

import { generateWhatsAppLink } from '@/lib/whatsapp-utils'
import { MessageCircle } from 'lucide-react'
import { Reveal } from './primitives'

export function CtaFooter() {
  return (
    <>
      {/* CTA */}
      <section
        className="bg-gradient-to-br from-roof to-brass px-4 py-24 sm:px-6 sm:py-32"
        aria-labelledby="cta-heading"
      >
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2
              id="cta-heading"
              className="font-serif text-3xl font-semibold leading-tight text-mist text-balance sm:text-5xl"
            >
              Skip the form. Just WhatsApp us.
            </h2>
            <p className="mx-auto mt-5 max-w-md font-sans text-base leading-relaxed text-mist/85">
              No booking engines, no confirmation emails from a robot. Message
              us and we&apos;ll tell you if there&apos;s a bunk with your name on
              it.
            </p>
            <a
              href={generateWhatsAppLink({ phoneNumber: '+910000000000', source: 'story' })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-ink/20"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              Message the hostel
            </a>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink px-4 py-12 sm:px-6" role="contentinfo">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-serif text-lg font-semibold text-mist">
              MAD &amp; NOMAD
            </span>
            <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-sage/70">
              5/439/A, Rajeshwari Estate, Periya Karumbalam
              <br />
              Coonoor, Tamil Nadu 643102
            </p>
          </div>
          <p className="max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-sage/50">
            Concept mockup. Placeholder visuals, fictional details — no real
            bookings are processed here.
          </p>
        </div>
      </footer>
    </>
  )
}
