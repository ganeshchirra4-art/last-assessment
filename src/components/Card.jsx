import React from 'react'

const Card = ({title, price, thumbnail, discountPercentage}) => {
  return (
    <>
    <div className=' border border-xl m-5 rounded-xl p-5'>
        <div>
            <img src={thumbnail} alt="product-img" />
        </div>
        <div>
            <h1>{title}</h1>
            <p>{price}</p>
            <p>{discountPercentage}</p>
        </div>
         
    </div>
      
    </>
  )
}

export default Card
