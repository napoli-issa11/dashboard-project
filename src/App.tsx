import { useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
} from "react-router-dom";
import Users from "./pages/users/Users";
import Products from "./pages/products/Products";
import Home from "./pages/home/Home";
import Navbar from "./components/navbar/Navbar";
import Menu from "./components/menu/Menu";
import Footer from "./components/footer/Footer";
import User from "./pages/user/User";
import Product from "./pages/product/Product";
import "./styles/global.scss"
function App() {
  const [open, setOpen] = useState(false)
  function closeMenu() {
    setOpen(false)
  }
  const Layout = () => {
    return (
      <div className="main">
        <Navbar setOpen={setOpen} />
        <div className="container">

          <div className={`menuContainer ${open ? "active" : ""}`}>{open && (<div className="overLay" onClick={closeMenu}></div>)}<Menu setOpen={setOpen} /></div>
          <div className="contentContainer"><Outlet /></div>
        </div>
        <Footer />
      </div>
    )
  }
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/users",
          element: <Users />,
        },
        {
          path: "/products",
          element: <Products />,
        },
        {
          path: "/products/:id",
          element: <Product />,
        },
        {
          path: "/users/:id",
          element: <User />,
        }
      ]
    }])

  return <RouterProvider router={router} />

}

export default App
