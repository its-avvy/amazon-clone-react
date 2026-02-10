function ShopCard({ title, image }) {
  return (
    <div className="box">
      <div className="box-content">
        <h2>{title}</h2>
        <div
          className="box-img"
          style={{ backgroundImage: `url(${image})` }}
        ></div>
        <p>See more</p>
      </div>
    </div>
  );
}

export default ShopCard;
