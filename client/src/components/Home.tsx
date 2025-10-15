import React from 'react'
import Header from "../home/header";
import CategorySection from '../home/CategorySection';
import ProductShowcase from '../home/ProductShowcase';
import DiscountProducts from '../home/DiscountProducts';
import SummerSaleSection from '../home/SummerSaleSection';

export default function Home() {
  return (
    <div>
      <Header/>
      <CategorySection/>
      <ProductShowcase/>
      <DiscountProducts/>
      <SummerSaleSection />
    </div>
  ) 
}
