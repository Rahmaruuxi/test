import React from "react";
import { Button } from "./components/ui/button";
import Login from "./pages/auth/login";
import SignIn from "./pages/auth/signin";
import Layout from "./components/layout";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/dashboard";
// import Projects from "./pages/dashboard/projects";
// import Tasks from "./pages/dashboard/tasks";
import Users from "./pages/dashboard/users";
import CategoriesPage from "./pages/dashboard/categories";
import ProductsPage from "./pages/dashboard/products";
import OrdersPage from "./pages/dashboard/orders";
import OrderItemsPage from "./pages/dashboard/orderItems";
import LandingPage from "./pages/landing";
import Profile from "./pages/profile";
import Navbar from "./components/navbar";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import Footer from "./components/footer";
import CartPage from "./pages/cart";
import MyOrdersPage from "./pages/my-orders";
import About from "./pages/about";
import PaymentPage from "./pages/payment";
import ShopPage from "./pages/shop";

const AppContent = () => {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith('/dashboard');

  return (
    <div className="min-h-screen flex flex-col">
      {!isDashboardRoute && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/my-orders" element={<MyOrdersPage />} />
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<Dashboard />} />
            {/* <Route path="projects" element={<Projects />} /> */}
            {/* <Route path="tasks" element={<Tasks />} /> */}
            <Route path="users" element={<Users />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="orderitems" element={<OrderItemsPage />} />
          </Route>
        </Routes>
      </main>
      {!isDashboardRoute && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </Provider>
  );
};

export default App;
