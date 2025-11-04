import React from "react";
import Banner from "../banner/Banner";
import LatestProducts from "../latestProducts/LatestProducts";

const Home = () => {
  const latestProductsPromised = fetch(
    "http://localhost:3000/latest-products"
  ).then((res) => res.json());
  return (
    <div>
      <Banner></Banner>
      <LatestProducts
        latestProductsPromised={latestProductsPromised}
      ></LatestProducts>
    </div>
  );
};

export default Home;
