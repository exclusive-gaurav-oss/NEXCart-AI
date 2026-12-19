
import ProductCard from "./ProductCard";
import { PackageSearch } from "lucide-react";

function ProductGrid({ products }) {

  // Handle the case where no products exist.
  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <PackageSearch size={48} className="mb-4 text-gray-300" />

        <h3 className="text-xl font-semibold text-gray-700">
          No products found
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Products will appear here when they become available.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}

    </div>
  );
}

export default ProductGrid;
