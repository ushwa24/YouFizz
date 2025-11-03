import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { supabase } from '../lib/supabase';
import './CartPage.css';

interface Receipt {
  orderId: string;
  items: Array<{
    product_name: string;
    quantity: number;
    price: number;
    subtotal: number;
  }>;
  totalAmount: number;
  paymentAmount: number;
  change: number;
  timestamp: string;
}

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, sessionId } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const calculateItemCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const handlePayment = async () => {
    const payment = parseFloat(paymentAmount);
    const total = calculateSubtotal();

    if (isNaN(payment) || payment < 0) {
      alert('Please enter a valid payment amount');
      return;
    }

    if (payment < total) {
      alert(`Insufficient payment. Total is ₱${total.toLocaleString()}`);
      return;
    }

    setIsProcessing(true);
    try {
      const receiptItems = cartItems.map(item => ({
        product_name: item.product_name,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.price * item.quantity,
      }));

      const change = payment - total;
      const { data, error } = await supabase
        .from('orders')
        .insert([
          {
            session_id: sessionId,
            total_amount: total,
            status: 'completed',
            items: receiptItems,
          },
        ])
        .select('id')
        .maybeSingle();

      if (error) {
        console.error('Error creating order:', error);
        alert('Error creating order. Please try again.');
        setIsProcessing(false);
        return;
      }

      if (data) {
        const receiptData: Receipt = {
          orderId: data.id,
          items: receiptItems,
          totalAmount: total,
          paymentAmount: payment,
          change,
          timestamp: new Date().toLocaleString('en-PH'),
        };
        setReceipt(receiptData);
        await clearCart();
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Error during checkout. Please try again.');
      setIsProcessing(false);
    }
  };

  if (receipt) {
    return (
      <div className="cart-page">
        <div className="receipt-container">
          <div className="receipt">
            <div className="receipt-header">
              <h1>Receipt</h1>
              <p className="receipt-subtitle">Carbonated Beverages Store</p>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-id">
              <p>Order ID: {receipt.orderId}</p>
              <p>Date: {receipt.timestamp}</p>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-items">
              {receipt.items.map((item, index) => (
                <div key={index} className="receipt-item">
                  <div className="receipt-item-name">
                    <span>{item.product_name}</span>
                    <span className="receipt-qty">x{item.quantity}</span>
                  </div>
                  <div className="receipt-item-price">
                    ₱{item.subtotal.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-totals">
              <div className="receipt-row">
                <span>Subtotal:</span>
                <span>₱{receipt.totalAmount.toLocaleString()}</span>
              </div>
              <div className="receipt-row payment-row">
                <span>Payment:</span>
                <span>₱{receipt.paymentAmount.toLocaleString()}</span>
              </div>
              <div className="receipt-row change-row">
                <span>Change:</span>
                <span>₱{receipt.change.toLocaleString()}</span>
              </div>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-footer">
              <p>Thank you for your purchase!</p>
              <p>Come again soon</p>
            </div>

            <button className="print-btn" onClick={() => window.print()}>
              Print Receipt
            </button>

            <button
              className="continue-btn"
              onClick={() => {
                setReceipt(null);
                setShowCheckout(false);
                setPaymentAmount('');
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p className="empty-icon">🛒</p>
          <p>Your cart is empty</p>
          <p className="empty-description">Start adding products to your cart!</p>
        </div>
      ) : (
        <>
          <div className="cart-items-container">
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-details">
                    <h3>{item.product_name}</h3>
                    <p className="item-id">₱{item.price.toLocaleString()} each</p>
                  </div>

                  <div className="item-quantity">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className="item-subtotal">
                    ₱{(item.price * item.quantity).toLocaleString()}
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-header">
                <h2>Order Summary</h2>
              </div>

              <div className="summary-row">
                <span>Items:</span>
                <span className="summary-value">{calculateItemCount()}</span>
              </div>

              <div className="summary-row products-row">
                <span>Products:</span>
                <span className="summary-value">{cartItems.length}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row total-row">
                <span>Total:</span>
                <span className="total-amount">₱{calculateSubtotal().toLocaleString()}</span>
              </div>

              {!showCheckout ? (
                <>
                  <button
                    className="checkout-btn"
                    onClick={() => setShowCheckout(true)}
                  >
                    Proceed to Checkout
                  </button>

                  <button
                    className="clear-cart-btn"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>
                </>
              ) : (
                <div className="payment-section">
                  <div className="payment-divider"></div>

                  <div className="payment-input-group">
                    <label htmlFor="payment">Payment Amount (₱)</label>
                    <input
                      id="payment"
                      type="number"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      placeholder="Enter payment amount"
                      min="0"
                      step="1"
                    />
                  </div>

                  {paymentAmount && parseFloat(paymentAmount) >= calculateSubtotal() && (
                    <div className="change-info">
                      <span>Change:</span>
                      <span className="change-amount">
                        ₱{(parseFloat(paymentAmount) - calculateSubtotal()).toLocaleString()}
                      </span>
                    </div>
                  )}

                  <button
                    className="process-payment-btn"
                    onClick={handlePayment}
                    disabled={isProcessing || !paymentAmount}
                  >
                    {isProcessing ? 'Processing...' : 'Complete Payment'}
                  </button>

                  <button
                    className="cancel-btn"
                    onClick={() => {
                      setShowCheckout(false);
                      setPaymentAmount('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
