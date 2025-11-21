import React, { useEffect } from 'react'
import { fetchOrders } from '../Api/EcomerceApi'

function Orders()
{
    const [orders, setOrders] = React.useState([]);
    useEffect(() =>
    {
        const getOrders = async () =>
        {
            const result = await fetchOrders();
            setOrders(result || []);
        }
        getOrders();
    }, [])

    return (
        <div className="container app-main">
            <h2 className="page-title">Orders</h2>
            <div className="order-list">
                {
                    orders.map(order => (
                        <div key={order.id} className="order-item">
                            <div className="order-meta">
                                <div><strong>Order ID:</strong> {order.id}</div>
                                <div><strong>Customer:</strong> {order.customerId}</div>
                                <div><strong>Total:</strong> ${order.totalAmount}</div>
                            </div>
                            <div className="order-items">
                                <div><strong>Order Date:</strong> {order.orderDate}</div>
                                <small><strong>Items:</strong> {order.orderItems && order.orderItems.length > 0 ? order.orderItems.map(item => `${item.productName} (Qty: ${item.quantity})`).join(', ') : '—'}</small>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Orders