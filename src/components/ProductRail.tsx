import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { catalogProducts, type CatalogProduct } from "@/data/catalog";
import { ProductGrid } from "./ProductGrid";

// 商品を横に送って見る列(2026-12-14 ユーザーの案。トップで使う)。
// 土台はブラウザの横スクロールと scroll-snap で、指でもキーボードでも送れる。矢印はそこへスクロールさせるだけ
export function ProductRail({
  id,
  brand,
  names,
  heading,
  note,
  to,
}: {
  id: string;
  brand: "maharani" | "atharva";
  names: string[];
  heading: ReactNode;
  note: string;
  to: "/products/maharani" | "/products/atharva";
}) {
  const products = names
    .map((name) => catalogProducts.find((p) => p.brand.key === brand && p.item.name === name))
    .filter((p): p is CatalogProduct => Boolean(p));
  const track = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const sync = () => {
      const start = el.scrollLeft <= 2;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEdge((before) => (before.start === start && before.end === end ? before : { start, end }));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    sync();
    el.addEventListener("scroll", onScroll, { passive: true });
    const resize = new ResizeObserver(sync);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  // 端に着いて押せなくなったボタンにフォーカスが残らないよう、反対のボタンへ移す
  useEffect(() => {
    if (edge.start && document.activeElement === prev.current) next.current?.focus();
    if (edge.end && document.activeElement === next.current) prev.current?.focus();
  }, [edge]);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section className={`product-rail shell ${brand}`} aria-labelledby={id}>
      <div className="product-rail-head">
        <h2 id={id}>{heading}</h2>
        <p>{note}</p>
        <Link to={to} className="quiet-link">
          すべて見る <ArrowRight size={17} aria-hidden />
        </Link>
        <div className="product-rail-controls">
          <button ref={prev} type="button" aria-label="前の商品" disabled={edge.start} onClick={() => move(-1)}>
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button ref={next} type="button" aria-label="次の商品" disabled={edge.end} onClick={() => move(1)}>
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      </div>
      <div className="product-rail-track" ref={track} tabIndex={0} role="group" aria-label="商品">
        <ProductGrid products={products} showBrand={false} />
      </div>
    </section>
  );
}
