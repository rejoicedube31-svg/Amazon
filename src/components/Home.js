import React from 'react'
import './layout/Home.css';
import Products from './Products';

const Home = () => {
  return (
    <div className='home'>
        <div className='home__container'>
            <img src="https://m.media-amazon.com/images/I/81L5P7EuB-L._SX3000_.jpg" alt="Home" className='home_image'
            />
            <Products />
        
        
        </div>
        
    </div>
  )
}

export default Home