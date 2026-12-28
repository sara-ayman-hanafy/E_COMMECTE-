import Image from "next/image";
import FeaturedProducts from "./_components/FeaturedProducts";
import { Main } from "next/document";
import MainSlider from "./_components/MainSlider";

export default function Home() {
  return (
    <div>
<MainSlider></MainSlider>
    <FeaturedProducts></FeaturedProducts>
    </div>
    
  );
}
