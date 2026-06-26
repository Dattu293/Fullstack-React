import { useState } from "react";

function Cart({ onClose }) {
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            title: "Mahabharata",
            desc: "The greatest epic of ancient India.",
            price: 499,
            originalPrice: 599,
            qty: 1
        },
        {
            id: 2,
            title: "The Psychology of Money",
            desc: "Timeless lessons on wealth and happiness.",
            price: 399,
            originalPrice: 499,
            qty: 1
        }
    ]);
    
    const [paymentMethod, setPaymentMethod] = useState("paytm");
    const [showSuccess, setShowSuccess] = useState(false);

    const updateQty = (id, change) => {
        setCartItems(cartItems.map(item => {
            if (item.id === id) {
                return { ...item, qty: Math.max(1, item.qty + change) };
            }
            return item;
        }));
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const total = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const handlePay = (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        setShowSuccess(true);
        
        setTimeout(() => {
            setShowSuccess(false);
            setCartItems([]);
            onClose();
        }, 2000);
    };

    return (
        <div className="cart-overlay" onClick={onClose}>
            <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>Your cart</h2>
                    <button type="button" className="cart-close" onClick={onClose}>×</button>
                </div>

                {showSuccess ? (
                    <div className="success-message">
                        <h3>✓ Payment Successful!</h3>
                        <p>Your order has been placed.</p>
                    </div>
                ) : cartItems.length === 0 ? (
                    <p className="empty-cart">Cart is empty.</p>
                ) : (
                    <>
                        {cartItems.map(item => (
                            <div className="cart-item" key={item.id}>
                                <h3>{item.title}</h3>
                                <p className="item-desc">{item.desc}</p>
                                
                                <div className="item-row">
                                    <div className="qty-control">
                                        <button type="button" onClick={() => updateQty(item.id, -1)}>-</button>
                                        <span>{item.qty}</span>
                                        <button type="button" onClick={() => updateQty(item.id, 1)}>+</button>
                                    </div>
                                    
                                    <div className="item-price">
                                        <span className="original">₹{item.originalPrice}</span>
                                        <span className="current">₹{item.price}</span>
                                    </div>
                                </div>
                                
                                <button type="button" className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                            </div>
                        ))}

                        <div className="payment-section">
                            <div 
                                className={`payment-option ${paymentMethod === "paytm" ? "active" : ""}`}
                                onClick={() => setPaymentMethod("paytm")}
                            >
                                <span>Paytm</span>
                                <span className="pay-logo">P</span>
                            </div>
                            
                            <div 
                                className={`payment-option ${paymentMethod === "phonepe" ? "active" : ""}`}
                                onClick={() => setPaymentMethod("phonepe")}
                            >
                                <span>PhonePe</span>
                                <span className="pay-logo">Ph</span>
                            </div>
                        </div>

                        <div className="cart-total">
                            <strong>Total: ₹{total}</strong>
                        </div>

                        <button type="button" className="checkout-btn" onClick={handlePay}>
                            PAY ₹{total}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default Cart; 