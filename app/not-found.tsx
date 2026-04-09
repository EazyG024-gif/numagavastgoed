import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="min-h-screen bg-crimson-gradient flex items-center justify-center relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-crimson-900/40 blur-3xl" />

      <div className="relative text-center px-4 max-w-lg mx-auto">
        <p className="font-serif text-8xl font-bold text-white/10 leading-none select-none mb-4">404</p>
        <h1 className="font-serif text-3xl font-bold text-white mb-4">Pagina niet gevonden</h1>
        <p className="text-white/60 text-base leading-relaxed mb-10 font-sans">
          De pagina die u zoekt bestaat niet of is verplaatst.
          Ga terug naar de homepage of neem contact met ons op.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn bg-white text-crimson-700 hover:bg-cream-100 active:scale-[0.98]">
            Terug naar home
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact opnemen
          </Link>
        </div>
      </div>
    </section>
  )
}
