import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useOpenProduct } from "./ProductPanel";
import { hairColors } from "@/data/hair-colors";
import { catalogProducts, displayProductName } from "@/data/catalog";
import hairImage from "@/assets/photo/home-hair-1200.webp";
import hairImageSmall from "@/assets/photo/home-hair-600.webp";

const colorProducts = hairColors.map((color) => ({
  color,
  product: catalogProducts.find((product) => product.item.name === color.product)!,
}));

// マハラニのページで、染めたあとの色から商品を選ぶ段
export function HairColorPicker() {
  const openProduct = useOpenProduct();
  return (
    <section className="home-colors" aria-labelledby="colors-title">
      <div className="home-colors-inner shell">
        <img
          className="home-colors-hair"
          src={hairImage}
          srcSet={`${hairImageSmall} 600w, ${hairImage} 1200w`}
          sizes="(max-width: 900px) 100vw, 30rem"
          alt="長い黒髪の女性の後ろ姿"
          loading="lazy"
          width={1200}
          height={1429}
        />
        <div className="home-colors-main">
        <div className="home-colors-intro quiet-heading">
          <div>
            <h2 id="colors-title">仕上がりの色から選ぶ</h2>
            <p>白髪を染めたときの目安で、髪によって変わります。</p>
          </div>
          <Link to="/guide" hash="colors" className="quiet-link">
            色の選び方 <ArrowRight size={17} />
          </Link>
        </div>
        {/* 白い毛を実際に染めた束の写真を、色見本として1色ずつ並べる */}
        <ul className="hair-swatches">
          {colorProducts.map(({ color, product }) => (
            <li key={color.name}>
              <button
                aria-haspopup="dialog"
                aria-label={`${color.name}（${product.item.name}）の詳細`}
                onClick={(event) => openProduct(product, event.currentTarget)}
              >
                <img
                  className="hair-swatch"
                  src={color.photo}
                  alt=""
                  loading="lazy"
                  width={100}
                  height={125}
                />
                <span className="hair-swatch-name">{color.name}</span>
                <span className="hair-swatch-product">
                  {displayProductName(product.item.name).replace(/\s.*$/, "")}
                </span>
              </button>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
