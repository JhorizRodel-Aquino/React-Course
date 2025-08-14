import { Fragment } from 'react';
import OrderHeader from './OrderHeader';
import OrderDetails from './OrderDetails';

function OrdersGrid({ orders }) {
    return (
        <div className="orders-grid">
            {orders.map(order => {
                return (
                    <Fragment key={order.id}>
                        <div className="order-container">
                            <OrderHeader order={order} />

                            <OrderDetails order={order} />
                        </div>
                    </Fragment>
                );
            })}
        </div>
    );
}

export default OrdersGrid;