import React from 'react'
import './Product.css';

function Product({id,image,title,rating,price}) {
  return (
    <div className='product'>
        <img src={image} alt={title} />
        <div className='product_info'>
            <p>{title}</p>
            <div className='product_rating'>
                <p>{rating}</p>
            </div>
            <p className='product_price'>
                <small>$</small>
                <strong>{price}</strong>
            </p>
        </div>
        <button className="product_button">Add to Basket</button>
    </div>
  )
}

export default Product