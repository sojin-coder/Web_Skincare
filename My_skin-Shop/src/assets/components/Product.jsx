import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import {
  Star,
  Heart,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SlBasket } from "react-icons/sl";

function Product() {
  const { category } = useParams(); 
  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); 
  const searchQuery = searchParams.get("search") || ""; 

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // =========================
  // ១. ទាញយក Product ពី API
  // =========================
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const url = category
          ? `http://localhost/my_skincare/Web_skincare/my_skincare_api/get_products_by_category.php?category=${category}`
          : `http://localhost/my_skincare/Web_skincare/my_skincare_api/get_products_by_category.php`;

        const res = await fetch(url);
        const data = await res.json();

        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  // =========================
  // ២. ចម្រោះទំនិញតាមពាក្យ Search
  // =========================
  useEffect(() => {
    if (searchQuery.trim() !== "") {
      const filtered = products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [searchQuery, products]);

  // =========================
  // ៣. មុខងារ Add to Cart
  // =========================
  const handleAdd = (item) => {
    let savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = savedCart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      savedCart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(savedCart));
    window.dispatchEvent(new Event("cartUpdated"));
    alert(`Added ${item.name} to cart!`);
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-10 px-4 sm:px-6 md:px-8 lg:px-10 mt-[-4%]">
      {/* Header បង្ហាញឈ្មោះ Category ឬ Search */}
      <div className="max-w-7xl mx-auto mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-800 capitalize">
          {searchQuery
            ? `Search Results for "${searchQuery}"`
            : category
              ? `Shop ${category.replace("_", " ")}`
              : "All Products"}
        </h1>
        <p className="text-gray-500 mt-2">
          Showing {filteredProducts.length} products
        </p>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#fabef7] rounded-2xl p-4 shadow shadow-[#fa79f3] hover:shadow-lg transition"
            >
              <div className="relative h-56 bg-gray-50 rounded-xl overflow-hidden mb-4">
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow z-10">
                  <Heart size={16} className="text-gray-500" />
                </button>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain mix-blend-multiply"
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                />
              </div>
              <p className="text-xs text-purple-600 font-bold uppercase mb-1">
                {item.category_name || "Product"}
              </p>
              <h3 className="font-semibold text-gray-800 line-clamp-2">
                {item.name}
              </h3>
              <div className="flex items-center gap-1 mt-2">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-bold text-gray-700">4.8</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-purple-700">
                  ${parseFloat(item.price).toFixed(2)}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProduct(item)}
                    className="px-3 py-1.5 text-xs font-bold text-purple-700 border border-purple-700 rounded-full hover:bg-purple-700 hover:text-white"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleAdd(item)}
                    className="w-8 h-8 rounded-full border border-purple-700 flex items-center justify-center hover:bg-purple-700 hover:text-white"
                  >
                    <SlBasket size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <Search size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-lg text-gray-600">
            {searchQuery
              ? `No products found for "${searchQuery}".`
              : "No products found in this category."}
          </p>
          <button
            onClick={() => navigate("/product")}
            className="mt-4 text-purple-700 underline"
          >
            View All Products
          </button>
        </div>
      )}

      <button
        onClick={() => navigate("/product")}
        className="mt-8 text-white bg-[#f24df8] px-6 py-3 rounded-2xl mx-auto block hover:bg-[#d83bde] transition"
      >
        View All Products
      </button>

      {/* Product Modal (សម្រាប់បង្ហាញព័ត៌មានលម្អិត) */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2"
            >
              <X size={20} />
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-64 object-contain mb-4"
            />
            <h2 className="text-xl font-bold">{selectedProduct.name}</h2>
            <p className="text-purple-700 font-bold mt-2">
              ${parseFloat(selectedProduct.price).toFixed(2)}
            </p>
            <p className="text-gray-600 text-sm mt-3">
              {selectedProduct.description}
            </p>
            <button
              onClick={() => {
                handleAdd(selectedProduct);
                setSelectedProduct(null);
              }}
              className="w-full mt-6 bg-purple-700 text-white py-3 rounded-xl font-bold hover:bg-purple-800"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;
