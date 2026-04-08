import React from 'react'
import './Products.css';
import Product from './Product';

const Products = () => {
  return (
    <>
     <div className='products_row'>
       <Product 
       id='1' 
       title='The Lean Startup: How Constant Innovation Creates Radically Successful Businesses Paperback'
       image='https://m.media-amazon.com/images/I/81n1T4CYfmL._AC_UL480_FMwebp_QL65_.jpg'
       rating='4'
       price='29.99'
        />
       <Product 
       id='123456' 
       title='The Lean Startup: How Constant Innovation Creates Radically Successful Businesses Paperback'
       image='https://m.media-amazon.com/images/I/81n1T4CYfmL._AC_UL480_FMwebp_QL65_.jpg'
       rating='10'
       price='59.99'
       />
    </div>

    <div className='products_row'>
        <Product 
       id='1' 
       title='The Lean Startup: How Constant Innovation Creates Radically Successful Businesses Paperback'
       image='https://m.media-amazon.com/images/I/81n1T4CYfmL._AC_UL480_FMwebp_QL65_.jpg'
       rating='4'
       price='29.99'
        />
       <Product 
       id='123456' 
       title='The Lean Startup: How Constant Innovation Creates Radically Successful Businesses Paperback'
       image='https://m.media-amazon.com/images/I/81n1T4CYfmL._AC_UL480_FMwebp_QL65_.jpg'
       rating='10'
       price='59.99'
       />

       <Product 
       id='123456' 
       title='The Lean Startup: How Constant Innovation Creates Radically Successful Businesses Paperback'
       image='https://m.media-amazon.com/images/I/81n1T4CYfmL._AC_UL480_FMwebp_QL65_.jpg'
       rating='10'
       price='59.99'
       />
    </div>
    
    </>
   
  )
}

export default Products