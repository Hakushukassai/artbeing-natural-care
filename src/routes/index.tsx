import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BrandPair } from "@/components/BrandPair";
import { HomeHero } from "@/components/HomeHero";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/data/site";
import careDye from "@/assets/photo/care-dye-1200.webp";
import careDyeSmall from "@/assets/photo/care-dye-600.webp";
import careWash from "@/assets/photo/care-wash-1200.webp";
import careWashSmall from "@/assets/photo/care-wash-600.webp";
import careHead from "@/assets/photo/care-head-1200.webp";
import careHeadSmall from "@/assets/photo/care-head-600.webp";
import careSkin from "@/assets/photo/care-skin-1200.webp";
import careSkinSmall from "@/assets/photo/care-skin-600.webp";
import farmImage from "@/assets/origin/farm.jpg";
import buyingImage from "@/assets/origin/buying.jpg";
import stoneMillImage from "@/assets/origin/stone-mill.jpg";
import dyeTestImage from "@/assets/origin/dye-test.jpg";

export const Route = createFileRoute("/")({
  component: Home,
  head: () =>
    pageMeta(
      "髪と肌のナチュラルケア",
      "ヘナとハーブのマハラニ、オイルとスキンケアのアタルバ。株式会社アートビーングのナチュラルケア商品をご紹介します。",
    ),
});
// 用途ごとの入口。写真は社内の元データから書き出したもの(scripts/export-photos.py)
const cares = [
  {
    label: "髪を染める",
    to: "/products/maharani",
    hash: "color",
    image: careDye,
    small: careDyeSmall,
    alt: "ヘナの葉の上に並べたマハラニヘナの袋",
  },
  {
    label: "髪を洗う・整える",
    to: "/products/maharani",
    hash: "nocolor",
    image: careWash,
    small: careWashSmall,
    alt: "原料のハーブの上に置いたハーブシャンプー香る髪の袋",
  },
  {
    label: "髪と頭皮のケア",
    to: "/products/atharva",
    hash: "head",
    image: careHead,
    small: careHeadSmall,
    alt: "バナナの葉の上に置いたアタルバのヘアオイル",
  },
  {
    label: "肌のケア",
    to: "/products/atharva",
    hash: "skin",
    image: careSkin,
    small: careSkinSmall,
    alt: "アタルバのフェイスクリーム5種類",
  },
] as const;
// 公式サイトに掲載している産地と製造の写真。順番どおりに並べる
const origin = [
  { image: farmImage, width: 800, height: 636, text: "契約農園で農薬を使わずに育てます。" },
  { image: buyingImage, width: 700, height: 467, text: "現地で葉を確かめて買い付けます。" },
  { image: stoneMillImage, width: 700, height: 637, text: "石臼でゆっくり挽いて粉にします。" },
  { image: dyeTestImage, width: 700, height: 330, text: "髪の束を染めて色の出方を確かめます。" },
];
function Home() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <div className="shell home-brands">
          <BrandPair />
        </div>
        <nav className="home-cares shell" aria-labelledby="cares-title">
          <div className="quiet-heading">
            <h2 id="cares-title">用途から探す</h2>
            <Link to="/products" className="quiet-link">
              すべての商品 <ArrowRight size={17} />
            </Link>
          </div>
          <div className="home-care-row">
            {cares.map((care, index) => (
              <Reveal key={care.label} delay={index * 70}>
                <Link to={care.to} hash={care.hash} className="care-tile">
                  <img
                    src={care.image}
                    srcSet={`${care.small} 600w, ${care.image} 1200w`}
                    sizes="(max-width: 760px) 50vw, 25vw"
                    alt={care.alt}
                    loading="lazy"
                    width={1200}
                    height={1500}
                  />
                  <span className="home-care-label">
                    {care.label}
                    <ArrowRight size={16} aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </nav>
        <section className="home-origin" aria-labelledby="origin-title">
          <div className="shell">
            <div className="quiet-heading">
              <h2 id="origin-title">ヘナが届くまで</h2>
              <Link to="/about" className="quiet-link">
                私たちについて <ArrowRight size={17} />
              </Link>
            </div>
            <ol className="origin-steps">
              {origin.map((step, index) => (
                <Reveal key={step.text} tag="li" delay={index * 80}>
                  <span className="origin-photo">
                    <img
                      src={step.image}
                      alt=""
                      loading="lazy"
                      width={step.width}
                      height={step.height}
                    />
                  </span>
                  <span className="origin-step-number">{index + 1}</span>
                  <p>{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
