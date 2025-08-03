import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cartSlice";
import { useGetProductsQuery } from "@/redux/api/productApi";
import { Package, Calendar, DollarSign, ShoppingCart, Star, Truck, Shield, Clock } from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const LandingPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data: products, isLoading, error } = useGetProductsQuery();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleProductClick = (product) => {
    // Navigate to shop page for now (you can create product detail page later)
    navigate('/shop');
  };

  // Sample product images for demonstration
  const getProductImage = (productName) => {
    const name = productName.toLowerCase();
    if (name.includes('headphone') || name.includes('bluetooth') || name.includes('bluetc')) {
      return "https://i.pinimg.com/1200x/16/a9/27/16a927335cdcff4cb3b8fa90d492385b.jpg";
    } else if (name.includes('iphone') || name.includes('phone')) {
      return "https://www.telegraph.co.uk/content/dam/recommended/2024/09/26/TELEMMGLPICT000395572597_17273448146510_trans_NvBQzQNjv4BqqVzuuqpFlyLIwiB6NTmJwfSVWeZ_vEN7c6bHu2jJnT8.jpeg?imwidth=640";
    } else if (name.includes('mouse') || name.includes('wireless')) {
      return "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&crop=center";
         } else if (name.includes('abaya') || name.includes('classic abaya') || name.includes('dubai abaya') || name.includes('elegant abaya')) {
       // Beautiful abaya images
       if (name.includes('classic abaya')) {
         return "https://i.pinimg.com/1200x/bf/42/84/bf4284ee1206372e32117a81c3e8d6f9.jpg";
       } else if (name.includes('dubai abaya')) {
         return "https://i.pinimg.com/1200x/21/a5/66/21a566b64f5b043d7e6d74c281bac1a0.jpg";
       } else if (name.includes('elegant abaya')) {
         return "https://i.pinimg.com/1200x/bf/42/84/bf4284ee1206372e32117a81c3e8d6f9.jpg";
       } else {
         return "https://i.pinimg.com/1200x/21/a5/66/21a566b64f5b043d7e6d74c281bac1a0.jpg";
       }
     } else if (name.includes('scurf') || name.includes('scarf') || name.includes('hijab') || name.includes('chiffon hijabs')) {
       // Beautiful scarf/hijab images
       if (name.includes('scurf')) {
         return "https://i.pinimg.com/736x/a2/8a/7d/a28a7dd6f58521d58a49405ac8e3438f.jpg";
       } else if (name.includes('chiffon hijabs')) {
         return "https://i.pinimg.com/736x/c7/e0/2a/c7e02a7a573ec2e2c9eebdb16259961c.jpg";
       } else if (name.includes('hijab')) {
         return "https://i.pinimg.com/1200x/a3/99/77/a399770ab97d017098e395e208e1175c.jpg";
       } else {
         return "https://i.pinimg.com/736x/a2/8a/7d/a28a7dd6f58521d58a49405ac8e3438f.jpg";
       }
    } else if (name.includes('clothes') || name.includes('clothing') || name.includes('fashion')) {
      return "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop&crop=center";
    } else {
      return "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop&crop=center";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading amazing products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-red-600" />
          </div>
          <p className="text-red-600 text-lg">Error loading products. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50">
             {/* Hero Section with Carousel */}
       <section className="pt-20 pb-16">
         <HeroCarousel />
       </section>

      {/* Quick Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Free Shipping</h3>
              <p className="text-gray-600">On orders over $50</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Secure Payment</h3>
              <p className="text-gray-600">100% secure checkout</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Always here to help</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Easy Returns</h3>
              <p className="text-gray-600">30-day return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="py-20 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full opacity-20 blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6">
              Why Choose ShopZone?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience the best in online shopping with our premium features designed for your convenience and satisfaction
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Fast Delivery Card */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Package className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-4">
                Lightning Fast Delivery
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Get your orders delivered quickly and safely with our reliable shipping network. Same-day delivery available in select areas.
              </p>
            </div>

            {/* Track Orders Card */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Calendar className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-4">
                Real-Time Tracking
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Monitor your order status in real-time with our advanced tracking system. Get instant updates on your phone.
              </p>
            </div>

            {/* Best Prices Card */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <DollarSign className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-4">
                Best Price Guarantee
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Enjoy competitive prices and great deals on all our premium products. We match any competitor's price.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
                     {/* Section Header */}
           <div className="text-center mb-16">
             <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6">
               Featured Products
             </h2>
             <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
               Discover our handpicked collection of premium products with amazing quality and competitive prices
             </p>
             <Link to="/shop">
               <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                 View All Products
               </Button>
             </Link>
           </div>

          {/* Products Grid */}
          {products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {products.map((product) => (
                                 <div
                   key={product._id}
                   className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 overflow-hidden border border-gray-100 cursor-pointer"
                   onClick={() => handleProductClick(product)}
                 >
                  {/* Product Image Container */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50 p-6">
                    <div className="absolute top-4 right-4 z-10">
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold shadow-lg ${
                        product.stock > 0 
                          ? 'bg-gradient-to-r from-green-400 to-green-600 text-white' 
                          : 'bg-gradient-to-r from-red-400 to-red-600 text-white'
                      }`}>
                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      </div>
                    </div>
                    
                    {/* Product Image */}
                    <div className="relative w-full h-56 flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl overflow-hidden">
                      <img
                        src={getProductImage(product.name)}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      
                      {/* Subtle overlay for better text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    {/* Category Badge */}
                    <div className="mb-3">
                      <span className="inline-block bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        {product.category}
                      </span>
                    </div>

                    {/* Product Name */}
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                      {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2">(4.8)</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-gray-800">
                          ${product.price?.toFixed(2) || '0.00'}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ${(product.price * 1.2)?.toFixed(2) || '0.00'}
                        </span>
                      </div>
                      <div className="text-sm text-green-600 font-semibold bg-green-100 px-2 py-1 rounded-full">
                        Save 20%
                      </div>
                    </div>

                    {/* Stock Info */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Stock: {product.stock || 0} units</span>
                      </div>
                    </div>

                                         {/* Add to Cart Button */}
                     <button
                       onClick={(e) => {
                         e.stopPropagation();
                         handleAddToCart(product);
                       }}
                       disabled={product.stock <= 0}
                       className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-3 px-6 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                     >
                       <ShoppingCart className="w-5 h-5" />
                       <span>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
                     </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No Products Available</h3>
                <p className="text-gray-600">Please add some products through the admin dashboard.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
