import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import CartProvider from "./Providers/CartProvider";
import QueryProvider from "./Providers/QueryProvider";
import ProductDetail from "./Pages/ProductDetail2";
import Cart from "./Pages/Cart";
import UserProvider from "./Providers/UserProvider";
import LoginPage from "./Pages/LoginPage";
import SignUp from "./Pages/SignUp";
import AlertProvider from "./Providers/AlertProvider";
import NotFound from "./Pages/NotFound";
import ForgotPassword from "./Pages/ForgotPassword";
import ProtectedRoute from "./Routes/ProtectedRoute";
import AuthRoute from "./Routes/AuthRoute";
import LandingPage from "./Pages/LandingPage";

function App() {
  return (
    <>
      <AlertProvider>
        <UserProvider>
          <CartProvider>
            <QueryProvider>
              <div className="min-h-screen flex flex-col">
                <Navbar />
                <Routes>
                  <Route path={"/"} element={<LandingPage/>}/>
                  <Route path="/products" element={<Home />} />
                  <Route path="/products/:sku" element={<ProductDetail />} />
                  <Route
                    path="/cart"
                    element={
                      <ProtectedRoute>
                        <Cart />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<AuthRoute><SignUp /></AuthRoute>} />
                  <Route path="/forgot" element={<AuthRoute><ForgotPassword /></AuthRoute>} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                <Footer />
              </div>
            </QueryProvider>
          </CartProvider>
        </UserProvider>
      </AlertProvider>
    </>
  );
}

export default App;
