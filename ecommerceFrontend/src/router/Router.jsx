import React from 'react'
import {createBrowserRouter, createRoutesFromElements, RouterProvider, Route} from 'react-router-dom'
import Layout from "../components/Layout/Layout";
import Home from "../pages/Home/Home";
import Shop from "../pages/Shop/Shop";
import Cart from "../pages/Cart/Cart";
import Login from "../pages/Login/Login";
import NotFound from "../pages/NotFound/NotFound";
import Register from "../pages/Register/Register";
import ProductDetails from '../pages/ProductDetails/ProductDetails';
function AppRouter() {

    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path='/' element={<Layout/>}>
              <Route index element={<Home/>}/>
              <Route path='shop' element={<Shop/>}/>
              <Route path="product/:id" element={<ProductDetails />} />
              <Route path='cart' element={<Cart/>}/>
              <Route path='login' element={<Login/>}/>
              <Route path='register' element={<Register/>}/>
              <Route path='*' element={<NotFound/>}/>
            </Route>
        )
    )
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default AppRouter
