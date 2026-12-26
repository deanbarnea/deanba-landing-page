import { contact } from '../content/site'
import { Splice } from './Splice'

const channels = [
  { action: 'Call', ...contact.phone },
  { action: 'Email', ...contact.email },
  { action: 'Message', ...contact.whatsapp },
]

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="gutter bg-steel pt-20 pb-36 sm:pt-32 md:pb-28"
    >
      <h2 id="contact-title" className="title leading-[1.08]">
        <Splice>Have footage?</Splice>
        <br />
        <Splice delay={0.08}>Send it over.</Splice>
      </h2>
      <dl className="mt-14 grid gap-8 sm:mt-20">
        {channels.map(({ action, label, href }) => (
          <div key={action} className="grid items-baseline gap-1 sm:grid-cols-[9rem_1fr]">
            <dt className="font-medium">{action}</dt>
            <dd>
              <a
                href={href}
                className="font-display text-[clamp(1.35rem,4.2vw,3.5rem)] leading-tight font-extrabold tracking-tight underline decoration-2 underline-offset-8 hover:text-charcoal hover:bg-white hover:no-underline"
              >
                {label}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** Keeps every contact action within thumb reach on phones. */
export function ContactBar() {
  return (
    <nav
      aria-label="Contact Dean"
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 border-t border-steel-light bg-charcoal pb-[env(safe-area-inset-bottom)] text-center font-bold md:hidden"
    >
      <a href={contact.phone.href} className="py-4">
        Call
      </a>
      <a href={contact.whatsapp.href} className="bg-white py-4 text-charcoal">
        WhatsApp
      </a>
      <a href={contact.email.href} className="py-4">
        Email
      </a>
    </nav>
  )
}
