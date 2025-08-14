import { Fragment } from 'react';
import { Link } from 'react-router';
import ProductDetails from './ProductDetails';

function OrderDetails({ order }) {
    return (
        <div className="order-details-grid">
            {order.products.map(orderProduct => {
                return (
                    <Fragment key={orderProduct.product.id}>
                        <div className="product-image-container">
                            <img src={orderProduct.product.image} />
                        </div>

                        <ProductDetails orderProduct={orderProduct} />

                        <div className="product-actions">
                            <Link to={`/tracking/${order.id}/${orderProduct.productId}`}>
                                <button className="track-package-button button-secondary">
                                    Track package
                                </button>
                            </Link>
                        </div>
                    </Fragment>
                );
            })}

        </div>
    );
}

export default OrderDetails;