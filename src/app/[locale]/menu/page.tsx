import React from 'react'
import { getProductsByCategory } from '@/server/db/products'
import Menu from '@/components/menu';

async function MenuPage() {
  const categories = await getProductsByCategory();
  // const products = await getProducts();
  return (
    <main>
      {categories.map((category) => {
        return (
          <section key={category.id} className='section-gap'>
            <div className='container text-center'>
              <h1 className='text-primary font-bold text-4xl italic mb-6'>
                {category.name}</h1>
            </div>
            <Menu items={category.products} />
          </section>
        )
      })}
    </main>
  )
}

export default MenuPage;