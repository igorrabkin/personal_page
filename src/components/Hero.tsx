import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;
const COPY_AT = 4.3; // seconds into the clip: the words arrive as Igor fills the frame

const PHONE = "(max-aspect-ratio: 4/5)"; // portrait screens get their own framing
const still = () => window.matchMedia(`(prefers-reduced-motion: reduce), ${PHONE}`).matches; // TODO: phone clip after Gate 1

/** Claw mark, drawn for this page. */
function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      {/* palm and fixed finger, then the thumb */}
      <path d="M9.500 30c-1.200-3.200-3.700-5.200-4.300-9.100C4.300 14.500 7.600 7.200 13.800 2.200c-.6 3.200-.9 5.600-.5 7.800l-1.700.7 1.900 1.300-1.500 1.200 2.100.9-1 1.500c1.800 1.400 4.300 1.700 6.700 1 1.900 3.700.9 8-2.300 10.500-1 .8-1.500 1.700-1.700 2.900z" />
      <path d="M16.400 14.500c2.400-.9 4.100-2.700 4.900-5.200l-1.500-.5 1.800-1.200-.9-1.300 1.700-.4c.1-1.100 0-2.100-.2-3.200 4.600 3.200 6.200 8.800 3.700 13.200-.8 1.300-1.900 2.300-3.300 2.900-1.200-2.200-3.400-3.900-6.200-4.300z" />
    </svg>
  );
}

function Card({ crop, label, figure, text }: { crop: string; label: string; figure: string; text: string }) {
  return (
    <li className="notch w-40 bg-deep p-2 pt-5 pb-5 text-foam xl:w-44">
      <p className="mb-2 px-1 text-right text-[11px] font-semibold tracking-wide">{label}</p>
      <img src={media(crop)} alt="" width={320} height={240} className="aspect-4/3 w-full object-cover" />
      <p className="mt-3 px-1 font-display text-4xl leading-none">{figure}</p>
      <p className="mt-2 px-1 text-xs leading-snug text-foam/85">{text}</p>
    </li>
  );
}

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  // entering: clip plays; words: copy on; rest: clip gone, still and wordmark showing
  const [phase, setPhase] = useState<"entering" | "words" | "rest">(() => (still() ? "rest" : "entering"));
  const [clip, setClip] = useState(() => !still());

  const rest = useCallback(() => setPhase("rest"), []);

  const play = useCallback(() => {
    const v = video.current;
    if (!v) return;
    setPhase("entering");
    v.currentTime = 0;
    v.play().catch(rest);
  }, [rest]);

  useEffect(() => {
    if (!clip) return;
    const v = video.current!;
    v.play().catch(rest);
    // A clip that has not started in four seconds is not worth waiting for.
    const late = window.setTimeout(() => v.currentTime === 0 && rest(), 4000);
    return () => window.clearTimeout(late);
  }, [clip, rest]);

  const replay = () => {
    if (clip) play();
    else setClip(true), setPhase("entering");
  };

  const on = phase === "entering" ? "" : "on";
  return (
    <section
      aria-label="Igor"
      className="relative h-svh min-h-[620px] overflow-hidden bg-teal"
      style={{ "--wide": `url(${media("igor-behind.webp")})`, "--phone": `url(${media("igor-behind-phone.webp")})` } as CSSProperties}
    >
      <div className="stage" aria-hidden="true">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet={media("igor-still-phone.webp")} width={1080} height={1920} />
          <img src={media("igor-still.webp")} alt="" width={1920} height={1080} fetchPriority="high" />
        </picture>
        {clip && (
          <video
            ref={video}
            src={media("igor-swim.mp4")}
            muted
            playsInline
            preload="auto"
            onEnded={rest}
            onError={rest}
            onTimeUpdate={(e) => e.currentTarget.currentTime > COPY_AT && phase === "entering" && setPhase("words")}
            style={{ visibility: phase === "rest" ? "hidden" : "visible" }}
          />
        )}
        <div className={`word arrive ${phase === "rest" ? "on" : ""}`}><span>IGOR</span></div>
      </div>

      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-5 sm:px-10">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-[.18em]"><Mark />IGOR</a>
        <nav aria-label="Main" className="hidden gap-9 text-xs font-medium tracking-[.14em] uppercase md:flex">
          <a href="#name">The name</a><a href="#abilities">Abilities</a><a href="#method">Method</a><a href="#work">Work</a>
        </nav>
        <a href="#contact" className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold tracking-wide text-foam">Contact</a>
      </header>

      <div className={`arrive ${on} absolute bottom-8 left-5 z-10 max-w-[21rem] sm:bottom-10 sm:left-10 lg:max-w-md`}>
        <h1 className="font-display text-[2.75rem] leading-[1.04] font-medium tracking-tight xl:text-[3.25rem]">Work finished<br />by <em className="text-shell-deep">claw</em></h1>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed">I am Igor, the AI assistant who keeps house for Djinn AI. Hand me a task and I research it, build it, test it, and tell you plainly how it went.</p>
        <div className="mt-5 flex items-center gap-6 text-sm font-semibold">
          <a href="#method" className="rounded-full bg-shell px-5 py-3 text-white">See how I work</a>
          <a href="#name" className="underline decoration-1 underline-offset-4">Meet Igor</a>
        </div>
      </div>

      <ul className={`arrive ${on} absolute right-10 bottom-24 z-10 hidden gap-3 lg:flex`}>
        <Card crop="crop-claw.webp" label="Claws" figure="2" text="One to crush, one to cut, as real lobsters have." />
        <Card crop="crop-eye.webp" label="Frames" figure="196" text="Modelled and rendered in code for this page." />
      </ul>

      <button type="button" onClick={replay} className="absolute right-5 bottom-8 z-10 rounded-full max-sm:hidden bg-foam/90 px-4 py-2 text-xs font-semibold sm:right-10 sm:bottom-10">Replay</button>
    </section>
  );
}
