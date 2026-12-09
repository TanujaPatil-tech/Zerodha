import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom"; 
import './index.css';
import App from './App';

import 'react-toastify/dist/ReactToastify.css';

import HomePage from './landing_page/home/homePage';
import Signup from './pages/Signup';
import Login from './pages/Login';
import AboutPage from './landing_page/about/aboutPage';
import ProductPage from './landing_page/product/ProductPage';
import PricingPage from './landing_page/pricing/pricingPage';
import SupportPage from './landing_page/support/supportPage';
import NotFound from './landing_page/NotFound';

import Navbar from './landing_page/navbar';
import Footer from './landing_page/footer';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage/>}></Route>
      <Route path="/signup" element={<Signup/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/about" element={<AboutPage/>}></Route>
      <Route path="/product" element={<ProductPage/>}></Route>
      <Route path="/pricing" element={<PricingPage/>}></Route>
      <Route path="/support" element={<SupportPage/>}></Route>
      <Route path="*" element={<NotFound/>}></Route>
    </Routes>
  <Footer/>
  </BrowserRouter>
);