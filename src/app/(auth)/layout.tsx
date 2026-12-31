import Image from "next/image"
import Link from "next/link"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-[1600px] grid-rows-[auto_1fr] lg:grid-cols-2 lg:grid-rows-1 lg:gap-8 lg:p-6">
      <header className="relative isolate flex h-44 flex-col items-start overflow-hidden bg-sky-100 px-5 py-5 text-slate-950 sm:h-56 sm:px-10 lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)] lg:min-h-96 lg:rounded-[2rem] lg:p-12">
        <Image
          fill unoptimized loading="eager" alt=""
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=85"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-sky-50 via-sky-50/70 to-transparent lg:bg-gradient-to-b lg:from-sky-50 lg:via-sky-50/70 lg:to-transparent" />
        <Link className="inline-flex items-center gap-2 font-sans" href="/">
          <Image src="/logo-icon.png" alt="" width={36} height={36} className="h-8 w-auto lg:h-10" />
          <span className="text-lg font-extrabold leading-none tracking-tight lg:text-2xl">
            travelytrips
            <span className="mt-1 block text-[10px] font-medium tracking-wide lg:text-xs">Explore · Book · Travel</span>
          </span>
        </Link>
        <p className="mt-4 text-[28px] font-bold leading-[1.02] tracking-tight sm:text-4xl lg:mt-20 lg:text-5xl xl:text-6xl">
          Travel more,<br />
          <span className="text-blue-700">worry <span className="underline decoration-amber-400 decoration-4 underline-offset-4">less.</span></span>
        </p>
      </header>

      <div className="relative z-10 -mt-7 flex min-w-0 items-start justify-center px-3 sm:px-6 lg:mt-0 lg:items-center lg:py-4">
        <section className="w-full max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-4 py-6 shadow-[0_14px_45px_#16488812] sm:p-8 [&_input]:min-h-11 [&_input]:min-w-0 [&_input]:focus:ring-2 [&_input]:focus:ring-blue-500/30 max-sm:[&_input]:text-base [&_button[type=submit]]:min-h-12 [&_button[type=submit]]:rounded-full">
          {children}
        </section>
      </div>
    </main>
  )
}
