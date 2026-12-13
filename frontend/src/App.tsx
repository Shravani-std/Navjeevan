import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Quality from "./pages/Quality";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Customer side (login, signup, cart, account dashboard)
import UserLogin from "./user/pages/UserLogin";
import Signup from "./user/pages/Signup";
import Cart from "./user/pages/Cart";
import UserRoute from "./user/UserRoute";
import AccountLayout from "./user/pages/AccountLayout";
import Overview from "./user/pages/Overview";
import NewOrder from "./user/pages/NewOrder";
import MyOrders from "./user/pages/MyOrders";
import MyEnquiries from "./user/pages/MyEnquiries";
import Profile from "./user/pages/Profile";

// Admin side
import AdminLogin from "./admin/pages/Login";
import ProtectedRoute from "./admin/ProtectedRoute";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import AdminProducts from "./admin/pages/Products";
import AdminOrders from "./admin/pages/Orders";
import AdminCustomers from "./admin/pages/Customers";
import AdminEnquiries from "./admin/pages/Enquiries";
import SiteContent from "./admin/pages/SiteContent";
import Admins from "./admin/pages/Admins";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/account" element={<UserRoute />}>
          <Route element={<AccountLayout />}>
            <Route index element={<Overview />} />
            <Route path="new-order" element={<NewOrder />} />
            <Route path="orders" element={<MyOrders />} />
            <Route path="enquiries" element={<MyEnquiries />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin panel: only people with an admin account (created by an admin) can sign in */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
          <Route path="content" element={<SiteContent />} />
          <Route path="admins" element={<Admins />} />
        </Route>
      </Route>
    </Routes>
  );
}
