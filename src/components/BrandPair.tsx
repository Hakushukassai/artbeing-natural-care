import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
// 公式サイトの写真：それぞれのブランドの商品だけを、原料と一緒に写したもの
import maharaniImage from "@/assets/real/maharani-brand.jpg";
import atharvaImage from "@/assets/real/atharva-brand.jpg";
import maharaniLogo from "@/assets/logo/maharani.svg";
import atharvaLogo from "@/assets/logo/atharva.webp";

// ブランドの入口。写真の下に、ブランド名の文字の代わりにロゴを置く。トップページと「私たちについて」で使う(2026-12-07)
export function BrandPair() {
  return (
    <ul className="brand-entrys">
      <li>
        <Link to="/products/maharani" className="brand-entry maharani">
          <img className="brand-entry-photo" src={maharaniImage} alt="" loading="lazy" width={750} height={441} />
          <span className="brand-entry-body">
            <img src={maharaniLogo} alt="マハラニ" width={718} height={381} />
            <span>ヘナ・ハーブシャンプー</span>
            <ArrowRight size={22} aria-hidden />
          </span>
        </Link>
      </li>
      <li>
        <Link to="/products/atharva" className="brand-entry atharva">
          <img className="brand-entry-photo" src={atharvaImage} alt="" loading="lazy" width={750} height={441} />
          <span className="brand-entry-body">
            <img src={atharvaLogo} alt="アタルバ" width={560} height={206} />
            <span>オイル・スキンケア</span>
            <ArrowRight size={22} aria-hidden />
          </span>
        </Link>
      </li>
    </ul>
  );
}
