
import { useEffect, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Container } from '../../components/ui/Container'
import { photos } from '../../data/site'

export function Hero() {
  const [loaded, setLoaded] = useState(false)

  // Movimento suave da imagem conforme o mouse
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, {
    stiffness: 45,
    damping: 20,
  })

  const springY = useSpring(y, {
    stiffness: 45,
    damping: 20,
  })

  const imageX = useTransform(springX, [-0.5, 0.5], [18, -18])
  const imageY = useTransform(springY, [-0.5, 0.5], [12, -12])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 150)

    return () => window.clearTimeout(timer)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()

    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <section
      id="inicio"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[650px] h-screen items-center justify-center overflow-hidden bg-black"
    >
      {/* Fotografia de fundo */}
      <motion.div
        style={{
          x: imageX,
          y: imageY,
          scale: 1.12,
        }}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{
          scale: 1.12,
          opacity: 1,
        }}
        transition={{
          scale: {
            duration: 2,
            ease: [0.16, 1, 0.3, 1],
          },
          opacity: {
            duration: 1.2,
          },
        }}
        className="absolute inset-[-3%]"
      >
        <img
          src={photos.hero}
          alt="Ambiente e trabalho da barbearia"
          onLoad={() => setLoaded(true)}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Sobreposição escura */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/55" />

      {/* Conteúdo principal */}
      <Container className="relative z-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">

          {/* Identificação superior */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-px w-8 bg-[#c7ad87]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/90 md:text-xs">
              Welcome to Blade Hub
            </p>

            <span className="h-px w-8 bg-[#c7ad87]" />
          </motion.div>

          {/* Título */}
          <div className="overflow-hidden py-2">
            <motion.h1
              initial={{ y: '110%', opacity: 0 }}
              animate={loaded ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 1.1,
                delay: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="section-title text-[clamp(4.5rem,12vw,10.5rem)] leading-[0.82] tracking-tight text-white"
            >
              PERSONAL
              <br />
              <span className="text-[#c7ad87]">BARBER</span>
            </motion.h1>
          </div>

          {/* Descrição */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.85,
            }}
            className="mt-7 max-w-md text-xs leading-7 text-white/80 md:text-sm"
          >
            More than a haircut. An experience built around your style,
            personality and confidence.
          </motion.p>

          {/* Localização */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={loaded ? { opacity: 1 } : {}}
            transition={{
              duration: 0.8,
              delay: 1,
            }}
            className="mt-3 text-[9px] uppercase tracking-[0.25em] text-white/60"
          >
            Your style starts here
          </motion.p>

          {/* Botão principal */}
          <motion.a
            href="#sobre"
            initial={{ opacity: 0, y: 25 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 1.15,
            }}
            whileHover={{
              scale: 1.05,
              backgroundColor: '#ffffff',
              color: '#090909',
            }}
            whileTap={{ scale: 0.96 }}
            className="group mt-9 inline-flex items-center gap-5 border border-white/70 px-7 py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white transition-colors"
          >
            Read More

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <ArrowUpRight size={15} />
            </span>
          </motion.a>

        </div>
      </Container>

      {/* Detalhe decorativo inferior */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: loaded ? 1 : 0 }}
        transition={{
          duration: 1.2,
          delay: 1.3,
        }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#c7ad87]/70"
      />
    </section>
  )
}
