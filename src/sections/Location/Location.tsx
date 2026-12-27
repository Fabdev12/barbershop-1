
import { motion } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Container } from '../../components/ui/Container'

const address = '27 Division St, New York, NY 10002'

const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

export function Location() {
  return (
    <section id="localizacao" className="bg-[#090909] py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

          {/* Informações da localização */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-kicker">
              Find us
            </span>

            <h2 className="section-title mt-5 text-5xl md:text-6xl">
              VISIT OUR
              <br />
              <span className="text-[#b9a17d]">BARBERSHOP.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/55">
              Come visit us and experience a premium barber service.
              We are ready to take care of your style.
            </p>

            <div className="mt-10 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15">
                <MapPin size={19} className="text-[#b9a17d]" />
              </div>

              <div>
                <span className="section-kicker">
                  Our address
                </span>

                <p className="mt-2 text-sm leading-6 text-white/80">
                  {address}
                </p>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="outline-button mt-9 inline-flex items-center gap-4 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em]"
            >
              Get directions
              <ArrowUpRight size={15} />
            </a>
          </motion.div>

          {/* Mapa */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="image-reveal relative h-[350px] overflow-hidden border border-white/10 md:h-[450px]"
          >
            <iframe
              title="Blade Hub location"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: 'grayscale(100%) invert(90%) contrast(90%)',
              }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

        </div>
      </Container>
    </section>
  )
}
