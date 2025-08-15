import dayjs from "dayjs";
import CartItemDetails from "./CartItemDetails";
import DeliveryOptions from "./DeliveryOptions";

function OrderSummary({ cart, deliveryOptions, loadCart }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map(cartItem => {
                const selectedDeliveryOptions = deliveryOptions.find(deliveryOption => {
                    return deliveryOption.id === cartItem.deliveryOptionId;
                });

                return (
                    <div key={cartItem.id} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {dayjs(selectedDeliveryOptions.estimatedDeliveryTimeMs).format('dddd, MMM D')}
                        </div>

                        <div className="cart-item-details-grid">   
                            <CartItemDetails cartItem={cartItem} loadCart={loadCart} />         
                            <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default OrderSummary;