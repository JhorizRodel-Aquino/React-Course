import dayjs from "dayjs";
import CartItemDetails from "./CartItemDetails";

function OrderSummary({ cart, deliveryOptions }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map(cartItem => {
                const selectedDeliveryOptions = deliveryOptions.find(deliveryOption => {
                    return deliveryOption.id === cartItem.deliveryOptionId;
                });

                return (
                    <div key={cartItem.id} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {dayjs(selectedDeliveryOptions.estimatedDeliveryTimeMs).format('dddd mmmm D')}
                        </div>

                        <CartItemDetails cartItem={cartItem} deliveryOptions={deliveryOptions} />
                    </div>
                );
            })}
        </div>
    );
}

export default OrderSummary;