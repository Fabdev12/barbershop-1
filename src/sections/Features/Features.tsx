import { motion } from 'motion/react'
import { Container } from '../../components/ui/Container'
import { photos } from '../../data/site'

const features = [{ title: 'Cuidado individual', sub: 'Atenção em cada detalhe' }, { title: 'Equipamentos premium', sub: 'Precisão e qualidade' }, { title: 'Consultoria gratuita', sub: 'Seu estilo, nossa expertise' }]

export function Features() {
  return <section className="grid md:grid-cols-3">
    {features.map((item, i) => <motion.a href="#contato" key={item.title} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * .12 }} className="image-reveal group relative flex h-[270px] items-center justify-center md:h-[340px]">
      <img src={photos.features[i]} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[.55]" />
      <div className="absolute inset-0 bg-black/25 transition group-hover:bg-black/50" />
      <div className="relative z-10 text-center"><p className="section-kicker mb-3">{item.sub}</p><h3 className="section-title text-4xl text-white md:text-5xl">{item.title}</h3><span className="mx-auto mt-5 grid h-9 w-9 place-items-center rounded-full border border-white/50 text-white transition group-hover:rotate-45 group-hover:bg-white group-hover:text-black">↗</span></div>
    </motion.a>)}
  </section>
}