import React from "react";
import ProductCard from "./ProductListProp";
import samcharge from "./img/products/samcharge.webp"
import applecase from "./img/products/applecase.webp"
import pixelbuds from "./img/products/pixelbuds.webp"


function Accessories() {
  return (
    <div className="products">
      <ProductCard
        productName="Generic Charger"
        images={samcharge}
        desc="A charger to keep your phone topped up through the day!"
        type="Charger"
        price="£10"
      />
      <ProductCard
        productName="iPhone Case"
        images={applecase}
        desc="A case to protect what matters to you the most: your phone!"
        type="Phone Case"
        price="£20"
      />
      <ProductCard
        productName="Google Pixel Buds"
        images={pixelbuds}
        desc="Bluetooth earbuds to listen to your songs on the go!"
        type="Earphones"
        price="£80"
      />
    </div>
  );
}

export default Accessories;