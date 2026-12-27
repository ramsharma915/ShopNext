import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  FaSearch,
} from "react-icons/fa";
import ProductCard from "../components/ProductCard";

// const productsData = [
//   {
//     _id: "1",
//     name: "Wireless Headphones",
//     category: "Electronics",
//     price: 2499,
//     oldPrice: 3499,
//     rating: 4.5,
//     image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
//   },
//   {
//     _id: "2",
//     name: "Smart Watch",
//     category: "Electronics",
//     price: 3999,
//     oldPrice: 4999,
//     rating: 4.2,
//     image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
//   },
//   {
//     _id: "3",
//     name: "Running Shoes",
//     category: "Fashion",
//     price: 1999,
//     oldPrice: 2999,
//     rating: 4.4,
//     image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
//   },
//   {
//     _id: "4",
//     name: "Classic Backpack",
//     category: "Fashion",
//     price: 1499,
//     oldPrice: 1999,
//     rating: 4.1,
//     image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
//   },
//   {
//     _id: "5",
//     name: "Modern Sunglasses",
//     category: "Accessories",
//     price: 999,
//     oldPrice: 1499,
//     rating: 4.3,
//     image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
//   },
//   {
//     _id: "6",
//     name: "Premium Camera",
//     category: "Electronics",
//     price: 25999,
//     oldPrice: 29999,
//     rating: 4.8,
//     image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
//   },
// ];

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [productsData,setProductsData]=useState([]);
  const {products} = useSelector((state)=>state.product);
  console.log(productsData);
  useEffect(()=>{setProductsData(products)},[products])
  // Filter Products
  let filteredProducts = productsData?.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort Products
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }


  

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-5 py-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Our Products
          </h1>
          <p className="text-gray-500 mt-2">
            Discover products you'll love.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-8">

        {/* Search and Sort */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">

          <div className="relative w-full md:w-96">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg outline-none"
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 mb-8">

          {["All", "Electronics", "Fashion", "Accessories"].map(
            (item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-5 py-2 rounded-full font-medium transition ${
                  category === item
                    ? "bg-blue-600 text-white"
                    : "bg-white border text-gray-600 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            )
          )}

        </div>

        {/* Product Count */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-semibold text-gray-800">
            All Products
          </h2>

          <p className="text-sm text-gray-500">
            {filteredProducts.length} Products Found
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {filteredProducts.map((product) => (
              <ProductCard product={product} key={product._id}/>
            ))}

          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Products Found
            </h2>
            <p className="text-gray-500 mt-2">
              Try searching for something else.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Products;
