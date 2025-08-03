import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cartSlice";
import { useGetProductsQuery } from "@/redux/api/productApi";
import { useGetCategoriesQuery } from "@/redux/api/categoryApi";
import { 
  Package, 
  ShoppingCart, 
  Star, 
  Filter, 
  Grid, 
  List,
  ChevronDown,
  Search,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const ShopPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data: products, isLoading, error } = useGetProductsQuery();
  const { data: categories } = useGetCategoriesQuery();

  // Debug logging
  console.log("Available categories:", categories);
  console.log("Available products:", products);
  
  // Log all electronics products specifically
  const electronicsProducts = products?.filter(product => 
    product.category?.toLowerCase().includes('electronic') || 
    product.category?.toLowerCase().includes('tech') ||
    product.category?.toLowerCase().includes('gadget') ||
    product.name?.toLowerCase().includes('phone') ||
    product.name?.toLowerCase().includes('headphone') ||
    product.name?.toLowerCase().includes('mouse') ||
    product.name?.toLowerCase().includes('bluetooth')
  );
  console.log("Electronics products found:", electronicsProducts);

  // State for filters and view
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [sortBy, setSortBy] = useState("name"); // name, price-low, price-high, newest

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleProductClick = (product) => {
    // Navigate to product detail page (you can create this later)
    // For now, we'll just show an alert
    alert(`Product: ${product.name}\nPrice: $${product.price}\nDescription: ${product.description}`);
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

  // Filter and sort products
  const filteredProducts = products?.filter(product => {
    // More flexible category matching
    let matchesCategory = selectedCategory === "all";
    
    if (selectedCategory !== "all") {
      const productCategory = product.category?.toLowerCase() || '';
      const selectedCat = selectedCategory?.toLowerCase() || '';
      
      // Exact match
      matchesCategory = productCategory === selectedCat;
      
      // If no exact match, try partial matching for electronics
      if (!matchesCategory && selectedCat.includes('electronic')) {
        matchesCategory = productCategory.includes('electronic') || 
                         productCategory.includes('tech') ||
                         productCategory.includes('gadget') ||
                         product.name?.toLowerCase().includes('phone') ||
                         product.name?.toLowerCase().includes('headphone') ||
                         product.name?.toLowerCase().includes('mouse') ||
                         product.name?.toLowerCase().includes('bluetooth');
      }
    }
    
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max;
    
    // Debug logging
    if (selectedCategory !== "all") {
      console.log(`Product: ${product.name}, Category: ${product.category}, Selected: ${selectedCategory}, Matches: ${matchesCategory}`);
    }
    
    return matchesCategory && matchesSearch && matchesPrice;
  }) || [];

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "newest":
        return new Date(b.createdAt) - new Date(a.createdAt);
      default:
        return a.name.localeCompare(b.name);
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                         <div>
               <h1 className="text-3xl font-bold text-gray-900">Shop</h1>
             </div>
            
            {/* Search Bar */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-4">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5" />
                <h2 className="text-lg font-semibold">Filters</h2>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === "all"
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    All Categories
                  </button>
                  {categories?.map((category) => (
                    <button
                      key={category._id}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === category.name
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Min Price</label>
                    <Input
                      type="number"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Max Price</label>
                    <Input
                      type="number"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Sort Options */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="name">Name A-Z</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>

                             {/* Clear Filters */}
               <Button
                 onClick={() => {
                   setSelectedCategory("all");
                   setSearchTerm("");
                   setPriceRange({ min: 0, max: 1000 });
                   setSortBy("name");
                 }}
                 variant="outline"
                 className="w-full"
               >
                 Clear All Filters
               </Button>

               {/* Debug Info */}
               {process.env.NODE_ENV === 'development' && (
                 <div className="mt-6 p-4 bg-gray-100 rounded-lg text-xs">
                   <h4 className="font-semibold mb-2">Debug Info:</h4>
                   <div className="space-y-1">
                     <p><strong>Categories:</strong> {categories?.map(c => c.name).join(', ') || 'None'}</p>
                     <p><strong>Products:</strong> {products?.length || 0}</p>
                     <p><strong>Selected Category:</strong> {selectedCategory}</p>
                     <p><strong>Filtered Products:</strong> {filteredProducts.length}</p>
                   </div>
                 </div>
               )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* View Toggle */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Products */}
            {sortedProducts.length > 0 ? (
              <div className={
                viewMode === "grid" 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-4"
              }>
                {sortedProducts.map((product) => (
                                                        <Card
                     key={product._id}
                     className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border-0 flex flex-col h-full ${
                       viewMode === "list" ? "flex-row" : ""
                     }`}
                     onClick={() => handleProductClick(product)}
                   >
                     <CardContent className={`p-0 flex flex-col h-full ${viewMode === "list" ? "flex-row w-full" : ""}`}>
                       {/* Product Image */}
                       <div className={`relative overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50 flex-shrink-0 ${
                         viewMode === "list" 
                           ? "w-48 h-48" 
                           : "w-full h-56"
                       }`}>
                         <img
                           src={getProductImage(product.name)}
                           alt={product.name}
                           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                         />
                         <div className="absolute top-3 right-3">
                           <Badge 
                             variant={product.stock > 0 ? "default" : "destructive"}
                             className="bg-white/90 backdrop-blur-sm text-gray-800 font-semibold px-3 py-1 rounded-full shadow-lg"
                           >
                             {product.stock > 0 ? "In Stock" : "Out of Stock"}
                           </Badge>
                         </div>
                         {/* Discount Badge */}
                         <div className="absolute top-3 left-3">
                           <Badge className="bg-red-500 text-white font-semibold px-3 py-1 rounded-full shadow-lg">
                             -20%
                           </Badge>
                         </div>
                       </div>

                       {/* Product Info */}
                       <div className={`p-6 flex flex-col flex-1 ${viewMode === "list" ? "flex-1" : ""}`}>
                         <div className="flex-1">
                           <div className="mb-3">
                             <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700 font-medium px-3 py-1 rounded-full">
                               {product.category}
                             </Badge>
                           </div>
                           
                           <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-blue-600 transition-colors">
                             {product.name}
                           </h3>
                           
                           <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                             {product.description}
                           </p>

                           {/* Rating */}
                           <div className="flex items-center mb-4">
                             <div className="flex items-center">
                               {[1, 2, 3, 4, 5].map((star) => (
                                 <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                               ))}
                             </div>
                             <span className="text-sm text-gray-500 ml-2 font-medium">(4.8)</span>
                           </div>

                           {/* Price */}
                           <div className="flex items-center justify-between mb-4">
                             <div className="flex items-center space-x-3">
                               <span className="text-2xl font-bold text-gray-900">
                                 ${product.price?.toFixed(2) || '0.00'}
                               </span>
                               <span className="text-sm text-gray-400 line-through">
                                 ${(product.price * 1.2)?.toFixed(2) || '0.00'}
                               </span>
                             </div>
                           </div>

                           {/* Stock Info */}
                           <div className="text-sm text-gray-500 mb-4 font-medium">
                             Stock: {product.stock || 0} units
                           </div>
                         </div>

                         {/* Add to Cart Button - Always at bottom */}
                         <div className="mt-auto">
                           <Button
                             onClick={(e) => {
                               e.stopPropagation();
                               handleAddToCart(product);
                             }}
                             disabled={product.stock <= 0}
                             className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                             size="sm"
                           >
                             <ShoppingCart className="w-4 h-4" />
                             <span>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
                           </Button>
                         </div>
                       </div>
                     </CardContent>
                   </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="bg-white rounded-lg shadow-sm border p-12 max-w-md mx-auto">
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Products Found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your filters or search terms.
                  </p>
                  <Button
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchTerm("");
                      setPriceRange({ min: 0, max: 1000 });
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage; 