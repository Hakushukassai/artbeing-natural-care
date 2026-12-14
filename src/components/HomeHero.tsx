import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import fieldImage from "@/assets/origin/field.jpg";
import saffronImage from "@/assets/photo/home-saffron-950.webp";
import girImage from "@/assets/photo/home-gir-1200.webp";
import atharvaLogo from "@/assets/logo/atharva.webp";
import { atharva, maharani } from "@/data/products";

// トップの最初の画面。横に送れるバナーで、数秒ごとに次へ進む。
// 2026-12-14 にユーザーの案で、1枚目をマハラニ・2枚目をアタルバ・3枚目を産地にして、それぞれのページへ進めるようにした
// (それまでは「インドの風景だけ」だった)。写真はブランドのページのバナーと同じものを使う。
// 土台はブラウザの横スクロールと scroll-snap。指でもキーボードでも送れて、矢印と点はそこへスクロールさせるだけにする
const slides = [
  { key: "maharani", src: maharani.hero, srcSet: `${maharani.heroSmall} 1200w, ${maharani.hero} 2400w`, alt: maharani.heroAlt, width: 2400, height: 1600 },
  { key: "atharva", src: atharva.hero, srcSet: `${atharva.heroSmall} 1200w, ${atharva.hero} 2400w`, alt: atharva.heroAlt, width: 2400, height: 1600 },
  // 公式サイト(maharani.jp/facecream.html)の写真。牛は、顔が文字に重ならないよう左右を反転している。
  // サフランは、左に入っていた縦書きの文字の部分を切り落としている
  { key: "gir", src: girImage, srcSet: undefined, alt: "アタルバの牛舎にいるギール種の牛", width: 1200, height: 632 },
  { key: "saffron", src: saffronImage, srcSet: undefined, alt: "赤いめしべがのぞくサフランの花", width: 950, height: 800 },
  { key: "origin", src: fieldImage, srcSet: undefined, alt: "インドのヘナ畑で葉を摘む人たち", width: 1600, height: 1066 },
] as const;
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
      className="home-hero"
      aria-roledescription="carousel"
      aria-labelledby="home-title"
      onPointerEnter={() => (held.current = true)}
      onPointerLeave={() => (held.current = false)}
      onFocus={() => (held.current = true)}
      onBlur={() => (held.current = false)}
    >
      <div className="home-slides-controls">
        <button type="button" aria-label="前のバナー" onClick={() => goTo(currentRef.current - 1)}>
          <ChevronLeft size={20} aria-hidden />
        </button>
        <button type="button" aria-label="次のバナー" onClick={() => goTo(currentRef.current + 1)}>
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
      <div className="home-slides-track" ref={track} tabIndex={0} role="group" aria-label="バナー">
        {slides.map((slide, index) => (
          <div
            key={slide.key}
            className={`home-slide ${slide.key}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slides.length}枚のうち${index + 1}枚目`}
          >
            <img
              className="home-slide-photo"
              src={slide.src}
              srcSet={slide.srcSet}
              sizes="(max-width: 900px) 100vw, 126vw"
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              loading={index === 0 ? undefined : "lazy"}
              fetchPriority={index === 0 ? "high" : undefined}
            />
            <div className="home-slide-copy">
              {slide.key === "maharani" && (
                <>
                  {/* 文は 2026-12-14 にユーザーから届いた原稿のまま */}
                  <h1 id="home-title" className="home-slide-catch large">
                    <span>混じりけのない自然を、</span>
                    <span>そのまま髪と肌へ。</span>
                  </h1>
                  <p className="home-brand-line" lang="en">
                    MAHARANI HENNA &amp; ATHARVA
                  </p>
                  <p className="home-slide-sub">
                    農薬不使用・化学薬品ゼロ。インドの伝統製法と石臼挽きが叶える、純度100%のオーガニックケア。
                  </p>
                  <Link to="/products/maharani" className="home-slide-link">
                    マハラニを見る <ArrowRight size={18} aria-hidden />
                  </Link>
                </>
              )}
              {slide.key === "atharva" && (
                <>
                  <img className="home-slide-logo" src={atharvaLogo} alt="アタルバ" width={560} height={206} />
                  <p className="home-slide-catch">
                    <span>{atharva.catch[0]}</span>
                    <span>{atharva.catch[1]}</span>
                  </p>
                  <p className="home-slide-sub">{atharva.sub}</p>
                  <Link to="/products/atharva" className="home-slide-link">
                    アタルバを見る <ArrowRight size={18} aria-hidden />
                  </Link>
                </>
              )}
              {slide.key === "gir" && (
                <>
                  <p className="home-slide-catch">
                    <span>ギール種の牛の</span>
                    <span>ミルクから作るギー</span>
                  </p>
                  <p className="home-slide-sub">そのギーが、アタルバのクリームのベースになります。</p>
                  <Link to="/products/atharva" className="home-slide-link">
                    アタルバを見る <ArrowRight size={18} aria-hidden />
                  </Link>
                </>
              )}
              {slide.key === "saffron" && (
                <>
                  <p className="home-slide-catch">
                    <span>肌のケア</span>
                  </p>
                  <Link to="/products/atharva" hash="skin" className="home-slide-link">
                    フェイスクリームを見る <ArrowRight size={18} aria-hidden />
                  </Link>
                </>
              )}
              {slide.key === "origin" && (
                <>
                  <p className="home-slide-catch">
                    <span>ヘナが届くまで</span>
                  </p>
                  <p className="home-slide-sub">2003年からインドの産地に通い、髪と肌のケア用品を作っています。</p>
                  <Link to="/about" className="home-slide-link">
                    私たちについて <ArrowRight size={18} aria-hidden />
                  </Link>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="home-slides-markers">
        {slides.map((slide, index) => (
          <button
            key={slide.key}
            type="button"
            aria-label={`${index + 1}枚目のバナー`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </section>
  );
}
