import ShopCard from "../../components/ui/ShopCard";

import box1 from "../../assets/images/box1_image.jpg";
import box2 from "../../assets/images/box2_image.jpg";
import box3 from "../../assets/images/box3_image.jpg";
import box4 from "../../assets/images/box4_image.jpg";
import box5 from "../../assets/images/box5_image.jpg";
import box6 from "../../assets/images/box6_image.jpg";
import box7 from "../../assets/images/box7_image.jpg";
import box8 from "../../assets/images/box8_image.jpg";


const shopData = [
  { title: "Clothes", image: box1 },
  { title: "Health & Personal Care", image: box2 },
  { title: "Furniture", image: box3 },
  { title: "Electronics", image: box4 },
  { title: "Beauty Picks", image: box5 },
  { title: "Pet Care", image: box6 },
  { title: "New Arrival in Toys", image: box7 },
  { title: "Discover Fashion Trends", image: box8 },
];

function ShopSection() {
  return (
    <div className="shop-section">
      {shopData.map((item, index) => (
        <ShopCard
          key={index}
          title={item.title}
          image={item.image}
        />
      ))}
    </div>
  );
}

export default ShopSection;
