
import Banner from "./components/HomeComponent/Banner";
import Tabing from "./components/HomeComponent/Tabing";
import TrendingCollection from "./components/HomeComponent/TrendingCollection";
import WhatCustomersay from "./components/HomeComponent/WhatCustomersay";
import Newletter from "./components/HomeComponent/Newletter";
import HomePageBestSellingProducts from "./components/HomeComponent/HomePageBestSellingProducts";



export default function Home() {
  return (
    <div className='w-full bg-white'>
    <Banner/>
    <Tabing/>
    <TrendingCollection/>
    <HomePageBestSellingProducts/>
    <WhatCustomersay/>
    <Newletter/>
    </div>
  );
}
