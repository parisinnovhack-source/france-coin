import Image from "next/image";

const stats = [
  { label: "Market Cap", value: "$2.4M", sub: "toward the national target" },
  { label: "24H Volume", value: "$684K", sub: "movement across the day" },
  { label: "Mission Progress", value: "41%", sub: "toward next milestone" },
  { label: "Updated", value: "Live", sub: "source: market feed" },
];

const tokenomics = [
  { label: "Supply", value: "1,000,000,000 $FRANCE" },
  { label: "Tax", value: "0/0" },
  { label: "Network", value: "Solana" },
  { label: "Launch Status", value: "Active" },
];

const gallery = [
  { src: "/louvre.jpg", title: "Culture" },
  { src: "/riviera.jpg", title: "Beauty" },
  { src: "/arc.jpg", title: "Momentum" },
  { src: "/napoleon.jpg", title: "Grandeur" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#081223] text-[#f8f4ed]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#081223]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-white/55">France Coin</p>
            <p className="mt-1 text-xl font-black uppercase tracking-tight">$FRANCE</p>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a href="#stats" className="hover:text-white">Live Stats</a>
            <a href="#mission" className="hover:text-white">Mission</a>
            <a href="#tokenomics" className="hover:text-white">Tokenomics</a>
            <a href="#gallery" className="hover:text-white">Gallery</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/10"
              aria-label="X"
            >
              <Image src="/x-icon.png" alt="X" width={20} height={20} />
            </a>
            <a
              href="https://pump.fun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/10"
              aria-label="Pump.fun"
            >
              <Image src="/pumpfun-icon.png" alt="Pump.fun" width={20} height={20} />
            </a>
            <a
              href="https://pump.fun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#e11d2e] px-5 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#c91322]"
            >
              Buy
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image src="/paris-skyline.jpg" alt="France skyline" fill priority className="object-cover opacity-35" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,35,0.55)_0%,rgba(8,18,35,0.82)_55%,rgba(8,18,35,0.98)_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-20">
          <div className="max-w-4xl">
            <div className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/85 backdrop-blur-sm">
              beauty • heritage • ambition • movement
            </div>
            <h1 className="mt-6 text-6xl font-black uppercase leading-[0.88] tracking-tight sm:text-7xl lg:text-8xl">
              France
              <br />
              Coin
            </h1>
            <p className="mt-4 text-xl font-semibold uppercase tracking-[0.25em] text-[#d7e6ff]">Own the beauty. Hold the legend.</p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
              France Coin is a memecoin built around the beauty, heritage, power, and timeless visual identity of France — from Paris to the Riviera, from revolution to empire, from art to ambition.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="https://pump.fun"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#1d4ed8] px-6 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#1a43bc]"
              >
                Buy on Pump.fun
              </a>
              <a
                href="#contract"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-white/10"
              >
                Copy Contract
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/12 bg-white/5 p-4 shadow-2xl backdrop-blur-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((item) => (
                <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-[#0c1931] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/45">{item.label}</p>
                  <p className="mt-3 text-3xl font-black tracking-tight text-white">{item.value}</p>
                  <p className="mt-2 text-sm text-white/60">{item.sub}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-[1.5rem] border border-white/10 bg-[#0c1931] p-5">
              <div className="flex items-center justify-between text-sm uppercase tracking-[0.28em] text-white/55">
                <span>Road to 100M</span>
                <span>41%</span>
              </div>
              <div className="mt-4 h-4 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[41%] rounded-full bg-[linear-gradient(90deg,#1d4ed8_0%,#ffffff_55%,#dc2626_100%)]" />
              </div>
              <p className="mt-3 text-sm text-white/65">Mission status: France Coin advances with beauty, history, and national myth.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contract" className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12 lg:py-12">
        <div className="rounded-[2rem] border border-white/10 bg-[#0c1931] p-6 shadow-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/45">Contract Address</p>
              <h2 className="mt-3 text-2xl font-black uppercase tracking-tight sm:text-3xl">Paste contract here when ready</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65">This block is designed to be copied instantly. Once you send the contract, I can patch the site with one-click copy behavior.</p>
            </div>
            <button className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-white/10">
              Copy CA
            </button>
          </div>
        </div>
      </section>

      <section id="mission" className="mx-auto max-w-7xl px-6 py-4 sm:px-10 lg:px-12 lg:py-6">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-[#0c1931] p-6 shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/45">Mission</p>
            <h3 className="mt-3 text-3xl font-black uppercase tracking-tight">A memecoin for a country worth admiring.</h3>
            <p className="mt-5 text-sm leading-8 text-white/70">
              France Coin exists to turn beauty, culture, history, elegance, rebellion, and national memory into a single visual meme asset. It is not just a token page — it is a tribute to a country whose imagery already feels mythic.
            </p>
            <p className="mt-4 text-sm leading-8 text-white/70">
              Paris, the Riviera, revolution, empire, art, monuments, and the idea of France itself: all of it folds into one instantly recognizable identity.
            </p>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 shadow-xl">
            <Image src="/eiffel.jpg" alt="Eiffel Tower" fill className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,35,0.05)_0%,rgba(8,18,35,0.6)_70%,rgba(8,18,35,0.85)_100%)]" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/60">Core narrative</p>
              <p className="mt-3 max-w-2xl text-2xl font-black uppercase tracking-tight">A beautiful country. A strong identity. A coin with immediate mythology.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="tokenomics" className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12 lg:py-12">
        <div className="grid gap-6 lg:grid-cols-4">
          {tokenomics.map((item) => (
            <article key={item.label} className="rounded-[2rem] border border-white/10 bg-[#0c1931] p-6 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/45">{item.label}</p>
              <p className="mt-4 text-2xl font-black uppercase tracking-tight">{item.value}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl px-6 py-4 sm:px-10 lg:px-12 lg:py-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/45">Gallery</p>
            <h3 className="mt-3 text-3xl font-black uppercase tracking-tight">The visual proof.</h3>
          </div>
          <p className="max-w-xl text-right text-sm text-white/60">Designed to be screenshot-worthy: beauty, symbols, monuments, and national energy.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {gallery.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c1931] shadow-xl">
              <div className="relative h-72">
                <Image src={item.src} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/45">{item.title}</p>
                <p className="mt-3 text-lg font-black uppercase tracking-tight">France as a memecoin aesthetic</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { src: "/revolution.jpg", title: "Revolution", text: "Identity, movement, memory, and symbolic force." },
            { src: "/napoleon.jpg", title: "Empire", text: "Grandeur, ambition, legend, and recognisable power." },
            { src: "/arc.jpg", title: "Capital Energy", text: "Night, traffic, monuments, momentum, and life." },
          ].map((card) => (
            <article key={card.title} className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c1931] shadow-xl">
              <div className="relative h-80">
                <Image src={card.src} alt={card.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,35,0.02)_0%,rgba(8,18,35,0.84)_100%)]" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/55">{card.title}</p>
                  <p className="mt-3 text-xl font-black uppercase tracking-tight text-white">{card.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#07101f]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-white/45">France Coin</p>
            <p className="mt-2 text-sm text-white/60">A memecoin built on beauty, history, and instantly recognizable national myth.</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/10">
              <Image src="/x-icon.png" alt="X" width={20} height={20} />
            </a>
            <a href="https://pump.fun" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/10">
              <Image src="/pumpfun-icon.png" alt="Pump.fun" width={20} height={20} />
            </a>
            <a href="https://pump.fun" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#dc2626] px-5 py-3 text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#c01f2a]">
              Buy $FRANCE
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
