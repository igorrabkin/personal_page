import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { media, PHONE } from "../media";

const CARDS_AT = 4.3; // seconds into the clip: the cards arrive as Igor fills the frame

type Phase = "entering" | "cards" | "rest";
type Framing = "wide" | "phone";

const framing = (): Framing => (window.matchMedia(PHONE).matches ? "phone" : "wide");
const root = () => document.documentElement;

function Card({ crop, label, figure, text }: { crop: string; label: string; figure: string; text: string }) {
  return (
    <li className="notch w-40 bg-deep p-2 pt-5 pb-5 text-foam xl:w-44">
      <p className="mb-2 px-1 text-right text-xs font-semibold">{label}</p>
      <img src={media(crop)} alt="" width={320} height={240} className="aspect-4/3 w-full object-cover" />
      <p className="mt-3 px-1 font-display text-4xl leading-none">{figure}</p>
      <p className="mt-2 px-1 text-xs leading-snug">{text}</p>
    </li>
  );
}

/**
 * The entrance. The still lies underneath from the start; the clip plays over it and is hidden
 * once it has ended on the same picture. index.html decides before first paint whether there is
 * an entrance at all (html[data-motion]), so without scripts, with reduced motion, or with a clip
 * that never starts, a visitor gets the still and every word.
 */
export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const [phase, setPhase] = useState<Phase>("entering");
  const [clip, setClip] = useState<Framing | null>(null);
  const [run, setRun] = useState(0);

  const rest = useCallback(async () => {
    await still.current?.decode().catch(() => undefined);
    setPhase("rest");
  }, []);

  useEffect(() => {
    if (root().dataset.motion === "clip") setClip(framing());
    else setPhase("rest");
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!clip || !v) return;
    v.currentTime = 0;
    v.play().catch(rest);
    // A clip that has not started in four seconds is not worth waiting for.
    const late = window.setTimeout(() => v.currentTime === 0 && rest(), 4000);
    return () => window.clearTimeout(late);
  }, [clip, run, rest]);

  const resting = phase === "rest";
  const toggle = () => {
    if (!resting) {
      video.current?.pause();
      rest();
      return;
    }
    root().dataset.motion = "clip"; // asked for, so it plays even with reduced motion
    setPhase("entering");
    setClip(framing());
    setRun((n) => n + 1);
  };

  return (
    <section
      id="top"
      aria-labelledby="headline"
      data-phase={phase}
      className="hero relative h-svh min-h-[640px] max-[359px]:min-h-[700px] overflow-hidden bg-teal"
      style={{ "--wide": `url(${media("behind-wide.webp")})`, "--phone": `url(${media("behind-phone.webp")})` } as CSSProperties}
    >
      <div className="stage" aria-hidden="true">
        <picture>
          <source media={PHONE} srcSet={media("still-phone.webp")} width={810} height={1440} />
          <img ref={still} src={media("still-wide.webp")} alt="" width={1920} height={1080} />
        </picture>
        <picture className="first">
          <source media={PHONE} srcSet={media("first-phone.webp")} width={810} height={1440} />
          <img src={media("first-wide.webp")} alt="" width={1920} height={1080} fetchPriority="high" />
        </picture>
        {clip && (
          <video
            ref={video}
            key={clip}
            muted
            playsInline
            preload="auto"
            onEnded={rest}
            onTimeUpdate={(e) => {
              if (e.currentTarget.currentTime > CARDS_AT) setPhase((p) => (p === "entering" ? "cards" : p));
            }}
          >
            <source src={media(`swim-${clip}.av1.mp4`)} type='video/mp4; codecs="av01.0.08M.08"' />
            <source src={media(`swim-${clip}.mp4`)} type='video/mp4; codecs="avc1.640028"' onError={rest} />
          </video>
        )}
        <div className="word arrive"><span>IGOR</span></div>
      </div>

      {/* Readable from the first moment: nobody should wait for a lobster to learn what the page is. */}
      <div className="words absolute bottom-8 left-5 z-10 max-w-[21rem] sm:bottom-10 sm:left-10 lg:max-w-md">
        <h1 id="headline" className="font-display text-[min(2.75rem,6svh,11vw)] leading-[1.04] font-medium tracking-tight sm:text-[clamp(2.5rem,3.3vw,4.5rem)]">
          Work finished{" "}<br />by <em className="text-shell-deep">claw</em>
        </h1>
        <p className="mt-3 max-w-[22rem] leading-relaxed text-pretty sm:mt-4">
          I am Igor, the AI assistant who keeps house for Djinn AI. Hand me a task and I research it, build it, test it, and tell you plainly how it went.
        </p>
        <div className="mt-5 flex items-center gap-6 text-sm font-semibold max-[359px]:gap-4">
          <a href="#method" className="rounded-full bg-shell px-5 py-3 text-white max-[359px]:px-4 transition-colors hover:bg-shell-deep">See how I work</a>
          <a href="#name" className="py-2 underline decoration-1 underline-offset-4 hover:decoration-2">Meet Igor</a>
        </div>
      </div>

      <ul className="copy arrive absolute right-10 bottom-24 z-10 hidden gap-3 min-[1400px]:flex" aria-label="About the picture">
        <Card crop="crop-claw.webp" label="Claws" figure="2" text="One to crush, one to cut, as real lobsters have." />
        <Card crop="crop-eye.webp" label="Frames" figure="196" text="Modelled and rendered in code for this page." />
      </ul>

      <button
        type="button"
        onClick={toggle}
        className="absolute right-5 bottom-9 z-10 rounded-full bg-foam px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-white sm:right-10 sm:bottom-10"
      >
        {resting ? "Replay" : "Skip"}<span className="sr-only"> the entrance</span>
      </button>
    </section>
  );
}
