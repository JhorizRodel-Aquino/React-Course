import axios from 'axios';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import Header from '../components/Header';
import './TrackingPage.css';

function TrackingPage({ cart }) {
    const { orderId, productId } = useParams();
    const [ order, setOrder] = useState(null);
    
    useEffect(() => {
        const fetchOrderData = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`);
            setOrder(response.data);
        }

        fetchOrderData();
    }, [orderId])

    if (!order) return null;

    const trackProduct = order.products.find(product => product.productId === productId);
    const totalDeliverTimeMs = trackProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
    const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
    let deliveryPercent = timePassedMs / totalDeliverTimeMs * 100;
    deliveryPercent = deliveryPercent >= 100 ? 100 : deliveryPercent;


    
    const isPreparing = deliveryPercent < 33;
    const isArriving = deliveryPercent >= 33 && deliveryPercent < 100;
    const isDelivered = deliveryPercent === 100;
    

    return (
        <>
            <title>Tracking</title>
            <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />


            <Header cart={cart} />

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        {deliveryPercent >= 100 ? "Delivered On" : "Arriving On"} {dayjs(trackProduct.estimatedDeliveryTimeMs).format('dddd, MMM D')} 
                    </div>

                    <div className="product-info">
                        {trackProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {trackProduct.quantity}
                    </div>

                    <img className="product-image" src="images/products/athletic-cotton-socks-6-pairs.jpg" />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing && 'current-status'}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${isArriving && 'current-status'}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${isDelivered && 'current-status'}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{width: `${deliveryPercent}%`}}></div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TrackingPage;

