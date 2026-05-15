import React from "react";
import ProductCard from "./ProductListProp";
import ipad from "./img/products/ipad.webp";
import lenovopad from "./img/products/lenovopad.webp";
import galaxypad from "./img/products/galaxypad.webp";


function Tablets() {
 return (
    <div className="products">
      <ProductCard
        productName="iPad"
        images={ipad}
        desc="An iPad that covers all your books, shows and more!"
        type="Tablet"
        price="£300"
      />
      <ProductCard
        productName="Lenovo Tablet"
        images={lenovopad}
        desc="A 10-inch tablet from lenovo that's perfect for movies"
        type="Tablet"
        price="£180"
      />
      <ProductCard
        productName="Galaxy Tablet"
        images={galaxypad}
        desc="A stylish tablet from Samsung that's good for art"
        type="Tablet"
        price="£210"
      />
    </div>
  );
}

export default Tablets;