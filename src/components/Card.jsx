import React from 'react'

const Card = ({ title, price, thumbnail, discountPercentage }) => {
    return (
        <>
            <div className=' border border-xl rounded-xl'>
                <div className='bg-white rounded-t-xl'>
                    <img src={thumbnail} alt="product-img" />
                </div>
                <div className='bg-green-900 w-full rounded-b-xl p-4 text-white h-[100px]'>
                    <h1 className='text-xl font-semibold flex items-center'>{title}</h1>
                    <p className='flex items-center'>$ {price}</p>
                    <p>{
                        discountPercentage > 0 ? (
                            <p>Discount {discountPercentage}%</p>
                        ) : (
                            <p>No Discount</p>
                        )
                    }</p>
                </div>

            </div>

        </>
    )
}

export default Card
