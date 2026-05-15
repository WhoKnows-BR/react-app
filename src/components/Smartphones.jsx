import React from "react";
import ProductCard from "./ProductListProp";
import iphone from "./img/products/iphone.webp";
import motarola from "./img/products/motarola.webp";
import samsung from "./img/products/samsung.webp";



function Smartphones() {
  return (
    <div className="products">
      <ProductCard
        productName="iPhone 17"
        images={iphone}
        desc="A modern, sleek apple-made phone that everybody wants!"
        type="Smartphone"
        price="£800"
      />
      <ProductCard
        productName="Motorola"
        images={motarola}
        desc="A cheaper budget phone that can do everything others can"
        type="Smartphone"
        price="£240"
      />
      <ProductCard
        productName="Samsung S26"
        images={samsung}
        desc="A flagship phone with strong processing at a premium price!"
        type="Smartphone"
        price="£880"
      />
    </div>
  );
}

export default Smartphones;
