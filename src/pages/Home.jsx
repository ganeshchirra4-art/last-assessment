import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import { useOutletContext } from 'react-router-dom'

const Home = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const { search } = useOutletContext();

    const getData = async () => {

        try {

            setLoading(true);

            let a = await fetch('https://dummyjson.com/carts');
            let b = await a.json();

            // Flatten all products
            const allProducts = b.carts.flatMap((cart) => cart.products);

            setTimeout(() => {
                setProducts(allProducts);
                setLoading(false);
            }, 2000);

        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getData();
    }, []);

    // Filter products
    const filteredProducts = products.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className='p-10'>

            {
                loading ? (

                    <div className='flex justify-center items-center h-screen'>
                        <div className='w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin'></div>
                    </div>

                ) : (

                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>

                        {
                            filteredProducts.map((items) => (

                                <Card
                                    key={items.id}
                                    thumbnail={items.thumbnail}
                                    title={items.title}
                                    price={items.price}
                                    discountPercentage={items.discountPercentage}
                                />

                            ))
                        }

                    </div>

                )
            }

        </div>
    )
}

export default Home