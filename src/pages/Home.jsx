import React, { useEffect } from 'react'
import { fetchProducts } from '../Api/EcomerceApi';
import { useNavigate } from 'react-router-dom';

function Home()
{
    const [product, setProduct] = React.useState([]);
    const navigate = useNavigate();
    useEffect(() =>
    {
        const getProduct = async () =>
        {
            const result = await fetchProducts();
            setProduct(result);
        }
        getProduct();
    }, [])
    return (
        <div className="container app-main">
            <h2 className="page-title">Products</h2>
            <div className="product-list">
                {
                    product.map(prod => (
                        <div key={prod.id} className="product-item">
                            <h3>{prod.name}</h3>
                            <p>{prod.productDescription}</p>
                            <p><strong>Price:</strong> ${prod.price}</p>
                            <p className="mt-1">ID: {prod.id}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Home