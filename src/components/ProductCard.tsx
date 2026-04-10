import { useNavigate } from "react-router-dom";

type Props = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
};

function ProductCard({ id, title, price, image, category }: Props) {
  const navigate = useNavigate();

  return (
    <div className="product-card" onClick={() => navigate(`/product/${id}`)}>
      <div className="card-img-wrap">
        <img src={image} alt={title} className="card-img" />
      </div>
      <div className="card-info">
        <span className="card-category">{category}</span>
        <p className="card-title">{title}</p>
        <p className="card-price">${price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default ProductCard;
