type ProductCardProps = {
  name: string;
  price: number;
  description?: string;
};

function ProductCard({ name, price, description }: ProductCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition">
      <h2 className="text-xl font-bold text-gray-800">
        {name}
      </h2>

      <p className="text-2xl font-bold text-blue-600 mt-3">
        ${price}
      </p>

      {description && (
        <p className="text-gray-500 mt-3">
          {description}
        </p>
      )}

      <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
        Buy Now
      </button>
    </div>
  );
}

export default ProductCard;