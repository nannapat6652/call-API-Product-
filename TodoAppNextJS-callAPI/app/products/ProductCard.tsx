import Image from "next/image";

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface ProductProps {
  product: ProductItem;
}

const ProductCard = ({ product }: ProductProps) => {
  return (
    <div className="flex flex-col border border-gray-300 p-3 rounded-lg w-[160px] hover:shadow-lg">
      
      <div className="flex justify-center">
        <Image
          src={product.image}
          alt="product"
          width={100}
          height={100}
          className="object-contain h-[100px]"
        />
      </div>

      <h2 className="text-xs font-bold mt-2 line-clamp-2">
        {product.title}
      </h2>

      <div className="flex justify-between items-center mt-2">
        <span className="text-xs font-bold text-purple-500">
          ${product.price}
        </span>

        <button className="text-xs rounded-2xl bg-purple-500 text-white px-2 py-1">
          Add to cart
        </button>
      </div>

    </div>
  );
};

export default ProductCard;