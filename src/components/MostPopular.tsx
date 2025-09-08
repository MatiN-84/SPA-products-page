
import { give3PupolarProducts } from "../helpers/helper";
import Product from "./Product";
import type { ProductT } from "../Constants/types";


interface MostPopularProps {
  data: ProductT[];
}

const MostPopular = ({ data }: MostPopularProps) => {
  const topRatedProducts: ProductT[] = give3PupolarProducts(data);

  return (
    <div className="mt-13">
      <h2 className="text-[#6b7280] text-[2rem]">Most popular products</h2>
      <div className="flex">
        {topRatedProducts.map((item) => (
          <Product key={item.id} item={item} displayStyle="GRID" />
        ))}
      </div>
    </div>
  );
};

export default MostPopular;
