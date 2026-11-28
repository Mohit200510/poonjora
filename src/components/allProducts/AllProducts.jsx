
import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";

import {
  ShoppingCart,
  Heart,
  Sparkles,
  Minus,
  Plus,
  BadgeCheck,
  Truck,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

import { supabase } from "../../supabaseClient";
import { CartContext } from "../../context/CartContext";

import styles from "./AllProducts.module.css";
import mobile from "./AllProductsMobile.module.css";

import collectionBanner from "../../assets/allproductsbanner3.png";

/* =========================================
   INDIVIDUAL PRODUCT CARD
========================================= */

function AllProductCard({ product }) {
  const {
    addToCart,
    cartItems,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const variants = product.product_variants || [];
  const hasVariants = variants.length > 0;

  const [selectedVariantId, setSelectedVariantId] = useState(
    () =>
      (variants.find((v) => v.is_default) || variants[0])?.id ??
      null
  );

  const selectedVariant = hasVariants
    ? variants.find(
        (v) => String(v.id) === String(selectedVariantId)
      ) ||
      variants.find((v) => v.is_default) ||
      variants[0]
    : null;

  /* VARIANT PRICE AND STOCK */

  const price = Number(
    selectedVariant?.sale_price ?? product.sale_price
  );

  const mrp = Number(
    selectedVariant?.mrp ?? product.mrp
  );

  const stock = selectedVariant?.stock ?? product.stock;

  const discount =
    mrp > price && mrp > 0
      ? Math.round(((mrp - price) / mrp) * 100)
      : 0;

  const outOfStock =
    stock != null && Number(stock) <= 0;

  /* VARIANT-SPECIFIC CART */

  const cartProduct = cartItems.find(
    (item) =>
      String(item.id) === String(product.id) &&
      String(item.variant_id ?? "") ===
        String(selectedVariant?.id ?? "")
  );

  const isInCart = Boolean(cartProduct);

  const cartKey = selectedVariant
    ? `${product.id}-${selectedVariant.id}`
    : String(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();

    if (isInCart || outOfStock) return;

    addToCart({
      ...product,
      quantity: 1,
      variant_id: selectedVariant?.id ?? null,
      variant_name: selectedVariant?.variant_name ?? null,
      weight: selectedVariant?.variant_name ?? product.weight,
      sale_price: price,
      mrp,
      stock,
    });
  };

  const changeQuantity = (e, action) => {
    e.stopPropagation();

    if (action === "increase") {
      if (
        stock != null &&
        cartProduct.quantity >= Number(stock)
      ) {
        return;
      }

      increaseQuantity(cartKey);
    } else {
      decreaseQuantity(cartKey);
    }
  };

  const increaseDisabled =
    stock != null &&
    isInCart &&
    cartProduct.quantity >= Number(stock);

  return (
    <article
      className={`${styles.productCard} ${mobile.mobileCard}`}
    >
      {/* PRODUCT IMAGE */}

      <div
        className={`${styles.imageWrapper} ${mobile.mobileImageWrapper}`}
      >
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
          />
        </Link>

        {/* WISHLIST */}

        <span
          className={`${styles.wishlistIcon} ${mobile.mobileWishlistIcon}`}
          aria-label="Wishlist"
        >
          <Heart size={19} />
        </span>

        {/* DISCOUNT BADGE */}

        {discount > 0 && (
          <span
            className={`${styles.discountBadge} ${mobile.mobileBadge}`}
          >
            {discount}% OFF
          </span>
        )}

        {/* MOBILE CART BUTTON */}

        {!isInCart ? (
          <button
            type="button"
            className={mobile.mobileCartButton}
            onClick={handleAddToCart}
            disabled={outOfStock}
          >
            <ShoppingCart size={15} />

            <span>
              {outOfStock ? "Out of Stock" : "Add to Cart"}
            </span>
          </button>
        ) : (
          <div className={mobile.mobileQtyControl}>
            <button
              type="button"
              onClick={(e) => changeQuantity(e, "decrease")}
              aria-label={`Decrease ${product.name} quantity`}
            >
              <Minus size={15} />
            </button>

            <span>{cartProduct.quantity}</span>

            <button
              type="button"
              onClick={(e) => changeQuantity(e, "increase")}
              disabled={increaseDisabled}
              aria-label={`Increase ${product.name} quantity`}
            >
              <Plus size={15} />
            </button>
          </div>
        )}
      </div>

      {/* PRODUCT INFORMATION */}

      <div
        className={`${styles.productInfo} ${mobile.mobileInfo}`}
      >
        <Link
          to={`/product/${product.id}`}
          className={`${styles.productName} ${mobile.mobileName}`}
        >
          {product.name}
        </Link>

        {/* VARIANT DROPDOWN */}

        {hasVariants ? (
          <select
            className={`${styles.variantSelect} ${mobile.mobileVariantSelect}`}
            value={selectedVariant?.id ?? ""}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => {
              e.stopPropagation();
              setSelectedVariantId(e.target.value);
            }}
            aria-label={`Select pack size for ${product.name}`}
          >
            {variants.map((variant) => (
              <option
                key={variant.id}
                value={variant.id}
              >
                {variant.variant_name} — ₹
                {Number(variant.sale_price ?? product.sale_price)}
              </option>
            ))}
          </select>
        ) : (
          <select
            className={`${styles.variantSelect} ${mobile.mobileVariantSelect}`}
            value="default"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Pack size for ${product.name}`}
          >
            <option value="default">
              {product.weight || "Standard Pack"} — ₹{price}
            </option>
          </select>
        )}

        {/* PRODUCT PRICE */}

        <div
          className={`${styles.priceRow} ${mobile.mobilePrice}`}
        >
          <strong>
            ₹{price.toLocaleString("en-IN")}
          </strong>

          {discount > 0 && (
            <>
              <del>
                ₹{mrp.toLocaleString("en-IN")}
              </del>

              <span
                className={`${styles.saving} ${mobile.mobileSaving}`}
              >
                {discount}% OFF
              </span>
            </>
          )}
        </div>

        {/* DESKTOP CART BUTTON */}

        {!isInCart ? (
          <button
            type="button"
            className={styles.cartButton}
            onClick={handleAddToCart}
            disabled={outOfStock}
          >
            <ShoppingCart size={17} />

            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        ) : (
          <div className={styles.desktopQtyControl}>
            <button
              type="button"
              onClick={(e) => changeQuantity(e, "decrease")}
              aria-label={`Decrease ${product.name} quantity`}
            >
              <Minus size={18} />
            </button>

            <span>{cartProduct.quantity}</span>

            <button
              type="button"
              onClick={(e) => changeQuantity(e, "increase")}
              disabled={increaseDisabled}
              aria-label={`Increase ${product.name} quantity`}
            >
              <Plus size={18} />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

/* =========================================
   ALL PRODUCTS PAGE
========================================= */

export default function AllProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const { data, error: fetchError } = await supabase
          .from("products")
          .select("*, product_variants(*)")
          .order("created_at", { ascending: false });

        if (!active) return;

        if (fetchError) throw fetchError;

        setProducts(data || []);
      } catch (fetchError) {
        if (active) {
          console.error("Unable to load products:", fetchError);
          setError("Unable to load products. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className={styles.page}>

      {/* BREADCRUMB */}

      <div className={styles.breadcrumbBar}>
        <div className={styles.breadcrumb}>
          <Link to="/">Home</Link>
          <span>›</span>
          <span>Products</span>
        </div>
      </div>

      {/* HERO */}

      <section
        className={`${styles.hero} ${mobile.mobileHero}`}
        style={{ "--hero-image": `url(${collectionBanner})` }}
      >
        <div
          className={`${styles.heroInner} ${mobile.mobileHeroInner}`}
        >
          <div className={styles.heroOrnament}>
            <span />
            <Sparkles size={20} />
            <span />
          </div>

          <h1>Our Sacred Collection</h1>

          <p>
            Discover authentic puja essentials to bring positivity,
            peace and prosperity to your home.
          </p>
        </div>
      </section>

      {/* PRODUCTS */}

      <section className={styles.collection}>
        <div className={styles.container}>
          <div className={styles.collectionHeader}>
            <p>
              {loading
                ? "Loading products..."
                : `${products.length} Products`}
            </p>
          </div>

          {error && (
            <p className={styles.message}>{error}</p>
          )}

          {!loading && !error && products.length === 0 && (
            <p className={styles.message}>
              No products available yet.
            </p>
          )}

          <div
            className={`${styles.productGrid} ${mobile.mobileGrid}`}
          >
            {products.map((product) => (
              <AllProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}

      <section className={styles.trustStrip}>
        <div className={styles.trustItem}>
          <BadgeCheck size={26} strokeWidth={1.7} />
          <span>Authentic Quality</span>
        </div>

        <div className={styles.trustItem}>
          <Truck size={26} strokeWidth={1.7} />
          <span>Pan India Delivery</span>
        </div>

        <div className={styles.trustItem}>
          <ShieldCheck size={26} strokeWidth={1.7} />
          <span>Secure Payments</span>
        </div>

        <div className={styles.trustItem}>
          <HeartHandshake size={26} strokeWidth={1.7} />
          <span>Trusted by Families</span>
        </div>
      </section>
    </main>
  );
}
