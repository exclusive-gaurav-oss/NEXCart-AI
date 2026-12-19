
import {
  ShoppingBag,
  Tag,
  ArrowUpRight,
  Store,
  Truck,
} from "lucide-react";

function ProductCard({ product }) {
  const offers = product.offers || [];

  // Calculate the lowest total price in each currency.
  const bestOffers = offers.reduce((best, offer) => {
    const total = Number(offer.price) + Number(offer.shipping_cost || 0);

    const existing = best[offer.currency];

    if (!existing || total < existing.total) {
      best[offer.currency] = { ...offer, total };
    }

    return best;
  }, {});

  const cheapestOffers = Object.values(bestOffers);

  const formatPrice = (price, currency) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(price);

  return (
    <article className="product-card group overflow-hidden rounded-[22px] border border-[#e7e9f2] bg-white">

      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#f7f7ff,#fdf8f2)]">
        <div className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-bold text-[#635bff] shadow-sm">
          {product.category || "Featured"}
        </div>
        <div className="absolute -bottom-14 -right-10 h-32 w-32 rounded-full bg-[#eceaff]" />
        <ShoppingBag
          size={58}
          strokeWidth={1.2}
          className="relative text-[#aaa6ef] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110"
        />
      </div>

      <div className="p-5">

        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
            {product.category}
          </span>
          <Tag size={16} className="text-gray-400" />
        </div>

        <p className="mb-1 text-sm text-gray-500">
          {product.brand || "Unbranded"}
        </p>

        <h3 className="min-h-12 text-lg font-semibold text-[#17172b]">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
          {product.description || "No description available."}
        </p>

        <div className="mt-5 border-t border-gray-100 pt-4">

          {cheapestOffers.length > 0 ? (
            <>
              <p className="mb-2 text-xs text-gray-400">
                Best available offer by currency
              </p>

              {cheapestOffers.map((offer) => (
                <div key={offer.currency} className="mb-3">

                  <p className="text-2xl font-bold text-violet-700">
                    {formatPrice(offer.total, offer.currency)}
                  </p>

                  <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <Store size={14} />
                    {offer.store?.name || offer.seller_name || "Unknown retailer"}
                  </div>

                  <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                    <Truck size={14} />
                    Shipping: {formatPrice(
                      Number(offer.shipping_cost || 0),
                      offer.currency
                    )}
                  </div>

                  <p className="mt-1 text-xs text-gray-500">
                    Availability: {offer.availability}
                  </p>

                  <a
                    href={offer.product_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-800"
                  >
                    Visit store <ArrowUpRight size={15} />
                  </a>

                </div>
              ))}
            </>
          ) : (
            <p className="text-sm text-gray-400">
              No offers currently available.
            </p>
          )}

          <div className="mt-4 border-t border-gray-100 pt-3 text-xs text-gray-400">
            Product ID: {product.id} · {offers.length} offer(s)
          </div>

        </div>

      </div>
    </article>
  );
}

export default ProductCard;
