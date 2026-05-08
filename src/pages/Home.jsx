import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import { useOutletContext } from 'react-router-dom'

const Home = () => {

    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [loading, setLoading] = useState(true);

    const { search } = useOutletContext();

    const getData = async () => {

        try {

            setLoading(true);

            let a = await fetch('https://dummyjson.com/carts');
            let b = await a.json();

            setData(b.carts);
            setFilteredData(b.carts);

            setTimeout(() => {
                setLoading(false);
            }, 800);

        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getData();
    }, []);

    useEffect(() => {

        setLoading(true);

        const timer = setTimeout(() => {

            const filtered = data.map((each) => ({
                ...each,
                products: each.products.filter((items) =>
                    items.title
                        .toLowerCase()
                        .includes(search.toLowerCase())
                )
            }));

            setFilteredData(filtered);

            setLoading(false);

        }, 2000);

        return () => clearTimeout(timer);

    }, [search, data]);

    return (

        <div>

            {
                loading ? (

                    <div className='flex justify-center items-center h-screen'>
                        <h1 className='text-4xl font-bold animate-pulse'>
                            Loading...
                        </h1>
                    </div>

                ) : (

                    <div className='grid grid-cols-4 justify-center p-10'>

                        {
                            filteredData.map((each) => (

                                <div key={each.id}>

                                    {
                                        each.products.map((items, index) => (

                                            <div key={index}>

                                                <Card
                                                    thumbnail={items.thumbnail}
                                                    title={items.title}
                                                    price={items.price}
                                                    discountPercentage={items.discountPercentage}
                                                />

                                            </div>

                                        ))
                                    }

                                </div>

                            ))
                        }

                    </div>

                )
            }

        </div>
    )
}

export default Home