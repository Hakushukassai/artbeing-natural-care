import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import fieldImage from "@/assets/origin/field.jpg";
import saffronImage from "@/assets/photo/home-saffron-950.webp";
import girImage from "@/assets/photo/home-gir-1200.webp";

// トップの最初の画面。写真は横に送れるスライドで、数秒ごとに次へ進む(2026-12-07 ユーザーの決めごと)。
// 写真はインドの畑の風景だけにして、商品や人物の写真は置かない。どの写真も全面に敷き、
// 元が小さい写真は拡大して埋める(地を塗って埋めない)。
// 土台はブラウザの横スクロールと scroll-snap。指でもキーボードでも送れて、矢印と点はそこへスクロールさせるだけにする
const slides: {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  position: string;
}[] = [
  { src: fieldImage, alt: "インドのヘナ畑で葉を摘む人たち", width: 1600, height: 1066, position: "50% 58%" },
  // 公式サイト(maharani.jp/facecream.html)の写真。上に入っていた文字の帯を切り落とし、
  // 牛の顔が見出しに重ならないよう左右を反転している
  { src: girImage, alt: "アタルバの牛舎にいるギール種の牛", width: 1200, height: 632, position: "50% 20%" },
  // 公式サイト(同じページ)のサフランの写真。左に入っていた縦書きの文字の部分を切り落としている
  { src: saffronImage, alt: "赤いめしべがのぞくサフランの花", width: 950, height: 800, position: "50% 50%" },
];
const INTERVAL = 6000;

export function HomeHero() {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  currentRef.current = current;
  const [status, setStatus] = useState("");
  // マウスを載せている間とキーボードで操作している間は、自動で進めない
  const held = useRef(false);
  // ボタンや点で送っている途中は true。続けて押したときに、向かっている1枚を基準にする
  const pending = useRef(false);

  const nearest = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return 0;
    return Math.round(el.scrollLeft / el.clientWidth);
  };
  const goTo = (index: number) => {
    const el = track.current;
    if (!el) return;
    const target = (index + slides.length) % slides.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pending.current = true;
    currentRef.current = target;
    el.scrollTo({ left: target * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
    setCurrent(target);
  };

  // 点の表示は、実際のスクロール位置に合わせる(指で送ったときも合うように)
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    let settle = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!pending.current) setCurrent(nearest());
      });
      clearTimeout(settle);
      settle = window.setTimeout(() => {
        pending.current = false;
        const index = nearest();
        setCurrent(index);
        setStatus((before) => {
          const next = `${slides.length}枚のうち${index + 1}枚目`;
          return before === next ? before : next;
        });
      }, 250);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    // 画面の幅が変わったら、見ていた1枚の位置へ合わせ直す
    const resize = new ResizeObserver(() => {
      el.scrollTo({ left: currentRef.current * el.clientWidth, behavior: "auto" });
    });
    resize.observe(el);
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
  }, []);

  // 自動で次へ。動きを減らす設定の人と、タブを見ていない間は進めない
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (held.current || document.hidden) return;
      goTo(currentRef.current + 1);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="brand-banner home"
      aria-roledescription="carousel"
      aria-labelledby="home-title"
      onPointerEnter={() => (held.current = true)}
      onPointerLeave={() => (held.current = false)}
      onFocus={() => (held.current = true)}
      onBlur={() => (held.current = false)}
    >
      <div className="home-slides">
        <div className="home-slides-controls">
          <button type="button" aria-label="前の写真" onClick={() => goTo(currentRef.current - 1)}>
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button type="button" aria-label="次の写真" onClick={() => goTo(currentRef.current + 1)}>
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
        <div className="home-slides-track" ref={track} tabIndex={0} role="group" aria-label="写真">
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              className="home-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${slides.length}枚のうち${index + 1}枚目`}
            >
              <img
                src={slide.src}
                srcSet={slide.srcSet}
                sizes="100vw"
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                style={{ objectPosition: slide.position }}
                loading={index === 0 ? undefined : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
              />
            </div>
          ))}
        </div>
        <div className="home-slides-markers">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`${index + 1}枚目の写真`}
              aria-current={index === current ? "true" : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {status}
        </p>
      </div>
      <div className="brand-banner-copy">
        <h1 id="home-title" className="brand-banner-catch">
          <span>インドのヘナと</span>
          <span>アーユルヴェーダのオイル</span>
        </h1>
        <p className="brand-banner-sub">2003年からインドの産地に通い、髪と肌のケア用品を作っています。</p>
      </div>
    </section>
  );
}
