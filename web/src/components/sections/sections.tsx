import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { m } from 'motion/react'
import { ArrowRight, Check, Compass, EyeOff, FolderOpen, Link2, ListChecks, Mail, MapPin, MessageCircle, TrendingDown } from 'lucide-react'
import { FlipLabel } from '@/components/ui/syntra-hero'
import { cn } from '@/lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const

export const Reveal = ({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <m.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    transition={{ duration: 0.7, ease: EASE, delay }}
    className={className}
  >
    {children}
  </m.div>
)

const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('n3-frame mx-auto max-w-360', className)}>{children}</div>
)

const Eyebrow = ({ children, light = false }: { children: ReactNode; light?: boolean }) => (
  <p
    className={cn(
      'flex items-center gap-3 text-[12px] font-semibold tracking-[0.18em] uppercase',
      light ? 'text-[#9fd3f5]' : 'text-(--color-n3-grey)'
    )}
  >
    <span aria-hidden className='n3-dot size-2 rounded-full bg-(--color-n3-accent)' />
    {children}
  </p>
)

const H2 = ({ children, light = false }: { children: ReactNode; light?: boolean }) => (
  <h2
    className={cn(
      'mt-5 font-(family-name:--font-n3-head) text-[clamp(1.8rem,1.2rem+1.6vw,2.6rem)] leading-[1.12] font-bold tracking-[-0.02em] text-balance',
      light ? 'text-white' : 'text-(--color-n3-ink)'
    )}
  >
    {children}
  </h2>
)

const SectionHead = ({ eyebrow, title, intro, light = false }: { eyebrow: string; title: string; intro?: ReactNode; light?: boolean }) => (
  <Reveal className='max-w-3xl'>
    <Eyebrow light={light}>{eyebrow}</Eyebrow>
    <H2 light={light}>{title}</H2>
    {intro && (
      <p className={cn('mt-5 text-[17px] leading-[1.65] text-pretty', light ? 'text-[#b9c6dc]' : 'text-(--color-n3-grey)')}>{intro}</p>
    )}
  </Reveal>
)

const card = 'rounded-[1.25rem] border border-[rgb(11_31_75/0.07)] bg-white shadow-[0_1px_2px_rgb(11_31_75/0.04),0_14px_34px_-20px_rgb(11_31_75/0.25)]'

// ───── Quiénes somos ─────
const GAPS = [
  { icon: TrendingDown, title: 'Pérdidas de producción', text: 'Mermas, scrap, reprocesos, baja recuperación de materiales y variabilidad de rendimientos.' },
  { icon: EyeOff, title: 'Baja visibilidad del desempeño', text: 'Indicadores sin definición, registros manuales dispersos y reportes tardíos para decidir.' },
  { icon: ListChecks, title: 'Procesos no estandarizados', text: 'Instrucciones incompletas, métodos distintos entre turnos y dependencia del conocimiento individual.' },
  { icon: Compass, title: 'Planificación y control débiles', text: 'Órdenes de fabricación, inventarios y consumos sin trazabilidad suficiente.' },
  { icon: FolderOpen, title: 'Sistemas solo documentales', text: 'Procedimientos alejados de la realidad de planta y acciones correctivas sin seguimiento.' }
]

export const About = () => (
  <section id='quienes' className='scroll-mt-20 py-24 lg:py-32'>
    <Container>
      <SectionHead
        eyebrow='Quiénes somos'
        title='Ingeniería en planta, no informes teóricos'
        intro={
          <>
            <strong className='text-(--color-n3-ink)'>INOS Industrial</strong> es una firma ecuatoriana de consultoría especializada en ingeniería de
            procesos, mejora continua y gestión operativa. Acompañamos a pequeñas y medianas empresas que necesitan producir con costos controlados,
            reducir desperdicios y cumplir estándares de calidad y seguridad, sin tener que contratar un departamento interno a tiempo completo.
          </>
        }
      />

      <Reveal className='mt-16'>
        <h3 className='font-(family-name:--font-n3-head) text-[18px] font-semibold text-(--color-n3-ink)'>Brechas operativas que atendemos</h3>
      </Reveal>
      <div className='mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5'>
        {GAPS.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.06} className={cn(card, 'p-6')}>
            <span className='grid size-11 place-items-center rounded-xl bg-(--color-n3-accent-soft)'>
              <Icon className='size-5 text-(--color-n3-accent)' strokeWidth={1.7} aria-hidden />
            </span>
            <h4 className='mt-5 font-(family-name:--font-n3-head) text-[16px] leading-snug font-semibold text-(--color-n3-ink)'>{title}</h4>
            <p className='mt-2 text-[14.5px] leading-[1.6] text-(--color-n3-grey)'>{text}</p>
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
)

// ───── Servicios ─────
const SERVICES = [
  {
    tag: 'INOS Optimization',
    title: 'Mejora Continua',
    items: [
      { name: 'Diagnóstico de optimización', text: 'Visita técnica acotada, levantamiento de línea base, identificación de pérdidas y plan de mejora priorizado.' },
      { name: 'Proyecto de mejora continua', text: 'Análisis de tiempos y cuellos de botella, reducción de desperdicios, AMEF, estandarización, KPI y verificación.' }
    ]
  },
  {
    tag: 'INOS Management',
    title: 'Sistemas de Gestión',
    items: [
      { name: 'Diagnóstico ISO (9001, 14001, 45001)', text: 'Matriz de brechas normativas frente a la operación real y plan estructurado de cierre.' },
      { name: 'Documentación y auditoría interna', text: 'Procedimientos operativos utilizables, formatos de registro, programa de auditoría interna e informe de hallazgos.' }
    ]
  },
  {
    tag: 'INOS Digital',
    title: 'Control Operativo',
    items: [
      { name: 'Dashboard de producción', text: 'Base de datos estructurada en Excel y Power BI para control de producción, inventarios, mermas, costos e indicadores.' }
    ]
  },
  {
    tag: 'INOS Process',
    title: 'Ingeniería de Procesos',
    items: [
      { name: 'Balance de materia / capacidad', text: 'Cálculos técnicos, balances de materia y energía, diagramas de flujo, análisis de capacidad y oportunidades de rendimiento.' }
    ]
  },
  {
    tag: 'INOS Partner',
    title: 'Continuidad',
    items: [{ name: 'Acompañamiento mensual', text: 'Revisión periódica de KPI, seguimiento de planes de acción en planta e informe ejecutivo gerencial.' }]
  }
]

export const Services = () => (
  <section id='servicios' className='scroll-mt-20 border-y border-(--color-n3-line) bg-white py-24 lg:py-32'>
    <Container>
      <SectionHead
        eyebrow='Líneas de servicio'
        title='Soluciones por área de intervención'
        intro='Alcance y valor sujetos a cotización técnica según número de procesos, turnos, sedes, disponibilidad de datos y complejidad operativa.'
      />

      <div className='mt-14 grid gap-5 md:grid-cols-2'>
        {SERVICES.map((s, i) => (
          <Reveal key={s.tag} delay={(i % 2) * 0.08} className={cn(card, 'overflow-hidden bg-(--color-n3-page)', i === SERVICES.length - 1 && 'md:col-span-2')}>
            <header className='bg-(--color-n3-ink) px-7 py-5'>
              <span className='text-[11.5px] font-bold tracking-[0.14em] text-[#7cc4f0] uppercase'>{s.tag}</span>
              <h3 className='mt-1 font-(family-name:--font-n3-head) text-[20px] font-semibold text-white'>{s.title}</h3>
            </header>
            <div className='divide-y divide-(--color-n3-line)'>
              {s.items.map(it => (
                <div key={it.name} className='px-7 py-5'>
                  <h4 className='font-(family-name:--font-n3-head) text-[15.5px] font-semibold text-(--color-n3-ink)'>{it.name}</h4>
                  <p className='mt-1.5 text-[14.5px] leading-[1.6] text-(--color-n3-grey)'>{it.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className='mt-8 text-[14px] text-(--color-n3-grey) italic'>
          INOS Industrial realiza acompañamiento y auditoría interna dentro de sus competencias técnicas; no actúa como organismo certificador.
        </p>
      </Reveal>
    </Container>
  </section>
)

// ───── Paquetes ─────
const PLANS = [
  {
    name: 'INOS Diagnóstico',
    items: ['Evaluación técnica acotada en planta', 'Identificación de pérdidas prioritarias', 'Establecimiento de línea base', 'Hoja de ruta de oportunidades']
  },
  {
    name: 'INOS Optimización',
    featured: true,
    items: ['Diagnóstico integral', 'Análisis de causas raíz', 'Diseño de soluciones', 'Tablero de KPI', 'Acompañamiento en la implementación']
  },
  {
    name: 'INOS Partner',
    items: ['Seguimiento mensual de indicadores clave', 'Auditoría de cumplimiento de estándares', 'Reunión gerencial de control', 'Horas de acompañamiento definidas']
  }
]

const TERMS = [
  { title: 'Diagnósticos', text: '50 % al inicio · 50 % contra entrega' },
  { title: 'Proyectos de implementación', text: '50 % al contratar · 40 % contra avance · 10 % al cierre' },
  { title: 'Acompañamiento mensual', text: 'Pago anticipado' }
]

export const Plans = ({ onSelect }: { onSelect: (plan: string) => void }) => (
  <section id='paquetes' className='scroll-mt-20 py-24 lg:py-32'>
    <Container>
      <SectionHead
        eyebrow='Paquetes de entrada'
        title='Valide resultados sin comprometer grandes presupuestos'
        intro='Tres modalidades estructuradas para empezar rápido, sin interrumpir la operación diaria.'
      />

      <div className='mt-14 grid items-stretch gap-5 lg:grid-cols-3'>
        {PLANS.map((p, i) => (
          <Reveal
            key={p.name}
            delay={i * 0.08}
            className={cn(
              card,
              'relative flex flex-col p-8',
              p.featured && 'border-(--color-n3-ink) bg-(--color-n3-ink) text-[#cfd8e8] lg:-my-3 lg:py-11'
            )}
          >
            {p.featured && (
              <span className='absolute -top-3 left-8 rounded-full bg-(--color-n3-accent) px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase'>
                Más completo
              </span>
            )}
            <h3 className={cn('font-(family-name:--font-n3-head) text-[21px] font-bold', p.featured ? 'text-white' : 'text-(--color-n3-ink)')}>{p.name}</h3>
            <ul className='mt-6 mb-8 flex-1 space-y-3'>
              {p.items.map(it => (
                <li key={it} className='flex gap-3 text-[15px] leading-snug'>
                  <Check className={cn('mt-0.5 size-4 shrink-0', p.featured ? 'text-[#7cc4f0]' : 'text-(--color-n3-accent)')} strokeWidth={2.2} aria-hidden />
                  <span className={p.featured ? '' : 'text-(--color-n3-ink)'}>{it}</span>
                </li>
              ))}
            </ul>
            <a
              href='#contacto'
              onClick={() => onSelect(p.name)}
              className={cn(
                'n3-flip inline-flex h-12 items-center justify-center rounded-full text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-n3-accent)',
                p.featured ? 'bg-(--color-n3-accent) text-white' : 'border border-(--color-n3-line) bg-white text-(--color-n3-ink)'
              )}
            >
              <FlipLabel className='gap-2'>
                Solicitar
                <ArrowRight className='size-4' strokeWidth={1.8} aria-hidden />
              </FlipLabel>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className={cn(card, 'mt-12 p-8')}>
        <h4 className='font-(family-name:--font-n3-head) text-[17px] font-semibold text-(--color-n3-ink)'>Condiciones comerciales</h4>
        <div className='mt-5 grid gap-5 sm:grid-cols-3'>
          {TERMS.map(t => (
            <div key={t.title} className='border-l-2 border-(--color-n3-accent-soft) pl-4'>
              <strong className='block text-[14.5px] text-(--color-n3-ink)'>{t.title}</strong>
              <span className='text-[14px] text-(--color-n3-grey)'>{t.text}</span>
            </div>
          ))}
        </div>
        <p className='mt-6 text-[14.5px] text-(--color-n3-grey)'>
          Toda propuesta incluye alcance delimitado, cronograma, criterios de aceptación y responsabilidades claras.
        </p>
      </Reveal>
    </Container>
  </section>
)

// ───── Metodología ─────
const STEPS = [
  { title: 'Evaluación técnica', text: 'Visita en planta, observación directa, levantamiento de datos y definición de línea base.', value: 'Saber dónde se pierde tiempo, material o margen.' },
  { title: 'Diseño de solución', text: 'Análisis de causas raíz, evaluación de alternativas, estimación de esfuerzo y priorización.', value: 'Plan de mejora viable y alineado a su realidad.' },
  { title: 'Implementación', text: 'Ejecución guiada en planta, estandarización de métodos, herramientas de control y capacitación.', value: 'Cambios aplicados sin detener la producción.' },
  { title: 'Verificación', text: 'Medición comparativa antes/después frente a la línea base y cierre de brechas pendientes.', value: 'Resultados respaldados por evidencia numérica.' },
  { title: 'Fidelización', text: 'Revisión periódica de indicadores, prevención de recaídas e identificación de nuevas oportunidades.', value: 'Mejoras sostenibles en el tiempo.' }
]

const PILLARS = [
  { title: 'Integridad y rigor técnico', text: 'Nunca prometemos porcentajes de ahorro antes de un diagnóstico con línea base verificable.' },
  { title: 'Soluciones a la medida', text: 'Cada procedimiento, formato o tablero responde a la operación real de su planta.' },
  { title: 'Confidencialidad absoluta', text: 'Información técnica, comercial, fórmulas y costos protegidos bajo acuerdos formales.' },
  { title: 'Red de especialistas', text: 'Aliados en SST, gestión ambiental, automatización, mantenimiento e inocuidad.' }
]

export const Method = () => (
  <section id='metodologia' className='scroll-mt-20 bg-(--color-n3-ink) py-24 lg:py-32'>
    <Container>
      <SectionHead
        light
        eyebrow='Metodología'
        title='Trabajo en 5 fases'
        intro='Cada intervención sigue una secuencia estructurada que garantiza rigor técnico, participación del personal de planta y trazabilidad de resultados.'
      />

      <ol className='mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5'>
        {STEPS.map((s, i) => (
          <li key={s.title} className='list-none'>
            <Reveal delay={i * 0.07} className='h-full rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-6'>
              <span className='font-(family-name:--font-n3-head) text-[13px] font-bold tracking-[0.12em] text-[#7cc4f0]'>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className='mt-3 font-(family-name:--font-n3-head) text-[17px] font-semibold text-white'>{s.title}</h3>
              <p className='mt-2 text-[14px] leading-[1.6] text-[#b9c6dc]'>{s.text}</p>
              <p className='mt-4 text-[14px] leading-[1.5] font-medium text-white'>→ {s.value}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <blockquote className='mx-auto mt-20 max-w-3xl text-center font-(family-name:--font-n3-head) text-[clamp(1.25rem,1rem+0.8vw,1.6rem)] leading-[1.45] font-semibold text-balance text-white'>
          «No prometemos resultados sin evidencia. Nos comprometemos a analizar, proponer, acompañar y medir.»
        </blockquote>
      </Reveal>

      <div className='mt-16 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4'>
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06} className='bg-(--color-n3-ink) p-6'>
            <h4 className='font-(family-name:--font-n3-head) text-[15.5px] font-semibold text-white'>{p.title}</h4>
            <p className='mt-2 text-[14px] leading-[1.6] text-[#b9c6dc]'>{p.text}</p>
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
)

// ───── Perfil ─────
export const Profile = () => (
  <section id='perfil' className='scroll-mt-20 py-24 lg:py-32'>
    <Container className='grid items-center gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20'>
      <Reveal className={cn(card, 'mx-auto w-full max-w-sm overflow-hidden')}>
        <div className='flex justify-center bg-gradient-to-b from-(--color-n3-accent-soft) to-white pt-8'>
          <img src={`${import.meta.env.BASE_URL}img/carlos.png`} alt='Ing. Carlos Veloz Muñoz' width={346} height={474} className='h-auto w-[78%]' />
        </div>
        <div className='border-t border-(--color-n3-line) px-7 py-5'>
          <p className='font-(family-name:--font-n3-head) text-[17px] font-bold text-(--color-n3-ink)'>Ing. Carlos Veloz Muñoz</p>
          <p className='text-[14px] font-medium text-(--color-n3-accent)'>Fundador · Dirección Técnica</p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <Eyebrow>Dirección técnica</Eyebrow>
        <H2>Ing. Carlos Veloz Muñoz</H2>
        <p className='mt-2 text-[14.5px] text-(--color-n3-grey)'>Ingeniero Mecánico · MSc. · MBA</p>
        <p className='mt-7 font-(family-name:--font-n3-head) text-[clamp(1.2rem,1rem+0.6vw,1.45rem)] leading-[1.45] font-semibold text-balance text-(--color-n3-ink)'>
          Transformo desafíos industriales en soluciones eficientes, sostenibles y rentables.
        </p>
        <div className='mt-6 space-y-4 text-[16.5px] leading-[1.7] text-pretty text-(--color-n3-grey)'>
          <p>
            Mi experiencia une la ingeniería con la gestión de proyectos, los procesos industriales, la eficiencia energética, la gestión de calidad y
            la optimización de operaciones.
          </p>
          <p>
            Hoy, a través de INOS, pongo ese conocimiento técnico al servicio de empresas que necesitan mejorar sus operaciones, desarrollar
            soluciones de ingeniería y transformar sus procesos para lograr mejores resultados.
          </p>
          <p>
            <strong className='text-(--color-n3-ink)'>Mi enfoque:</strong> entender el problema, diseñar la solución y generar resultados medibles.
          </p>
        </div>
      </Reveal>
    </Container>
  </section>
)

// ───── Contacto ─────
const EMAIL = 'carlosesteban.veloz@gmail.com'

const SERVICE_OPTIONS = [
  'INOS Diagnóstico',
  'INOS Optimización',
  'INOS Partner',
  'Diagnóstico ISO',
  'Dashboard de producción',
  'Balance de materia / capacidad',
  'Otro'
]

const field =
  'mt-1.5 w-full rounded-xl border border-(--color-n3-line) bg-white px-4 py-3 text-[15px] text-(--color-n3-ink) outline-none transition-colors focus:border-(--color-n3-accent) focus:ring-3 focus:ring-[rgb(26_143_214/0.15)]'

const label = 'block text-[13.5px] font-medium text-(--color-n3-ink)'

export const Contact = ({ servicio, setServicio }: { servicio: string; setServicio: (v: string) => void }) => {
  const [hint, setHint] = useState('Se abrirá su cliente de correo con el mensaje listo para enviar.')
  const [invalid, setInvalid] = useState<string[]>([])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const bad = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]'))
      .filter(f => !f.checkValidity() || f.value.trim() === '')
      .map(f => f.name)

    setInvalid(bad)

    if (bad.length) {
      setHint('Por favor complete nombre, correo válido y mensaje.')

      return
    }

    const d = Object.fromEntries(new FormData(form)) as Record<string, string>
    const subject = `Solicitud de reunión — ${d.servicio}${d.empresa ? ' — ' + d.empresa : ''}`
    const body =
      `Nombre: ${d.nombre}\nEmpresa: ${d.empresa || '-'}\nCorreo: ${d.correo}\nTeléfono: ${d.telefono || '-'}\n` +
      `Servicio de interés: ${d.servicio}\n\n${d.mensaje}`

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setHint('¡Gracias! Se abrió su cliente de correo para enviar la solicitud.')
  }

  const bad = (name: string) => invalid.includes(name) && 'border-red-400'

  return (
    <section id='contacto' className='scroll-mt-20 border-t border-(--color-n3-line) bg-white py-24 lg:py-32'>
      <Container className='grid gap-12 lg:grid-cols-2 lg:gap-20'>
        <Reveal>
          <Eyebrow>Siguiente paso</Eyebrow>
          <H2>Agende una reunión de descubrimiento</H2>
          <p className='mt-5 text-[17px] leading-[1.65] text-(--color-n3-grey)'>
            Sin compromiso: delimitamos el problema prioritario de su operación y cotizamos un diagnóstico acotado.
          </p>
          <ul className='mt-9 space-y-4 text-[15px] text-(--color-n3-ink)'>
            <li className='flex gap-3'>
              <MapPin className='mt-0.5 size-5 shrink-0 text-(--color-n3-accent)' strokeWidth={1.7} aria-hidden />
              Quito, Pichincha, Ecuador — atención presencial en planta y seguimiento remoto
            </li>
            <li className='flex gap-3'>
              <Mail className='mt-0.5 size-5 shrink-0 text-(--color-n3-accent)' strokeWidth={1.7} aria-hidden />
              <a href={`mailto:${EMAIL}`} className='hover:text-(--color-n3-accent)'>
                {EMAIL}
              </a>
            </li>
            <li className='flex gap-3'>
              <MessageCircle className='mt-0.5 size-5 shrink-0 text-(--color-n3-accent)' strokeWidth={1.7} aria-hidden />
              <a href='https://wa.me/593996250103' target='_blank' rel='noopener' className='hover:text-(--color-n3-accent)'>
                +593 99 625 0103 (WhatsApp)
              </a>
            </li>
            <li className='flex gap-3'>
              <Link2 className='mt-0.5 size-5 shrink-0 text-(--color-n3-accent)' strokeWidth={1.7} aria-hidden />
              <a
                href='https://www.linkedin.com/in/carlos-esteban-veloz-munoz-805870208'
                target='_blank'
                rel='noopener'
                className='hover:text-(--color-n3-accent)'
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <form noValidate onSubmit={handleSubmit} className={cn(card, 'space-y-4 bg-(--color-n3-page) p-6 sm:p-8')}>
            <div className='grid gap-4 sm:grid-cols-2'>
              <label className={label}>
                Nombre
                <input name='nombre' required autoComplete='name' className={cn(field, bad('nombre'))} />
              </label>
              <label className={label}>
                Empresa
                <input name='empresa' autoComplete='organization' className={field} />
              </label>
            </div>
            <div className='grid gap-4 sm:grid-cols-2'>
              <label className={label}>
                Correo
                <input type='email' name='correo' required autoComplete='email' className={cn(field, bad('correo'))} />
              </label>
              <label className={label}>
                Teléfono
                <input type='tel' name='telefono' autoComplete='tel' className={field} />
              </label>
            </div>
            <label className={label}>
              Servicio de interés
              <select name='servicio' value={servicio} onChange={e => setServicio(e.target.value)} className={field}>
                {SERVICE_OPTIONS.map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className={label}>
              Cuéntenos el problema principal de su operación
              <textarea name='mensaje' rows={4} required className={cn(field, 'resize-y', bad('mensaje'))} />
            </label>
            <button
              type='submit'
              className='n3-flip inline-flex h-13 w-full items-center justify-center rounded-full bg-(--color-n3-accent) text-[16px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-n3-ink)'
            >
              <FlipLabel className='gap-2'>
                Enviar solicitud
                <ArrowRight className='size-4' strokeWidth={1.8} aria-hidden />
              </FlipLabel>
            </button>
            <p role='status' className='text-center text-[13px] text-(--color-n3-grey)'>
              {hint}
            </p>
          </form>
        </Reveal>
      </Container>
    </section>
  )
}

// ───── Pie y botón de WhatsApp ─────
export const Footer = () => (
  <footer className='bg-(--color-n3-ink) py-8 text-[14px] text-[#b9c6dc]'>
    <Container className='flex flex-col gap-2 sm:flex-row sm:justify-between'>
      <p>
        <strong className='text-white'>INOS Industrial</strong> — Consultoría en Ingeniería, Optimización y Sistemas de Gestión
      </p>
      <p>© {new Date().getFullYear()} Carlos Veloz Muñoz · Quito, Ecuador</p>
    </Container>
  </footer>
)

export const WhatsAppButton = () => (
  <a
    href='https://wa.me/593996250103'
    target='_blank'
    rel='noopener'
    aria-label='Escribir por WhatsApp'
    className='fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgb(0_0_0/0.2)] transition-transform hover:scale-105'
  >
    <svg viewBox='0 0 24 24' aria-hidden className='size-7 fill-current'>
      <path d='M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z' />
    </svg>
  </a>
)
