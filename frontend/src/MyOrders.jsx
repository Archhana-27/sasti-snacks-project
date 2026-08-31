import { useEffect, useState } from "react";
import "./MyOrders.css";

const API_URL = "http://127.0.0.1:8000";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const fetchMyOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const savedCustomer = localStorage.getItem(
        "sasti_customer"
      );

      if (!savedCustomer) {
        setError("Please login to view your orders.");
        setLoading(false);
        return;
      }

      const customer = JSON.parse(savedCustomer);

      if (!customer.id) {
        setError("Customer information not found.");
        setLoading(false);
        return;
      }

      const response = await fetch(
        `${API_URL}/customer/${customer.id}/orders`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to fetch orders."
        );
      }

      // =====================================================
      // SHOW ONLY DELIVERED ORDERS
      // =====================================================

      const deliveredOrders = data.filter(
        (order) => order.status === "delivered"
      );

      setOrders(deliveredOrders);

    } catch (err) {
      console.error("My Orders Error:", err);

      setError(
        err.message || "Unable to load your orders."
      );

    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // ORDER STATUS TEXT
  // =====================================================

  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "Order Placed";

      case "confirmed":
        return "Confirmed";

      case "preparing":
        return "Preparing";

      case "out_for_delivery":
        return "Out for Delivery";

      case "delivered":
        return "Delivered";

      case "cancelled":
        return "Cancelled";

      default:
        return status;
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="my-orders-page">
        <div className="my-orders-loading">
          Loading your orders...
        </div>
      </div>
    );
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="my-orders-page">

      <div className="my-orders-container">

        {/* ================= HEADER ================= */}

        <div className="my-orders-header">

          <h1>My Orders</h1>

          <p>
            View your delivered orders
          </p>

        </div>


        {/* ================= ERROR ================= */}

        {error && (
          <div className="my-orders-error">
            ⚠️ {error}
          </div>
        )}


        {/* ================= NO DELIVERED ORDERS ================= */}

        {!error && orders.length === 0 && (
          <div className="my-orders-empty">

            <div className="my-orders-empty-icon">
              📦
            </div>

            <h2>No Delivered Orders</h2>

            <p>
              Your delivered orders will appear here.
            </p>

          </div>
        )}


        {/* ================= DELIVERED ORDERS ================= */}

        {!error && orders.length > 0 && (
          <div className="my-orders-list">

            {orders.map((order) => (

              <div
                className="my-order-card"
                key={order.order_id}
              >

                {/* ================= ORDER HEADER ================= */}

                <div className="my-order-top">

                  <div>

                    <span className="my-order-label">
                      Order ID
                    </span>

                    <strong>
                      #{order.order_id}
                    </strong>

                  </div>


                  {/* STATUS */}

                  <div
                    className={`my-order-status ${order.status}`}
                  >
                    {getStatusText(order.status)}
                  </div>

                </div>


                {/* ================= ORDER ITEMS ================= */}

                <div className="my-order-items">

                  {order.items.map((item, index) => (

                    <div
                      className="my-order-item"
                      key={`${order.order_id}-${item.product_id}-${index}`}
                    >

                      <div className="my-order-item-info">

                        <strong>
                          {item.product_name}
                        </strong>

                        <span>
                          Qty: {item.quantity}
                        </span>

                      </div>


                      <div className="my-order-item-price">

                        ₹{Number(item.subtotal).toFixed(2)}

                      </div>

                    </div>

                  ))}

                </div>


                {/* ================= ORDER DETAILS ================= */}

                <div className="my-order-details">

                  {/* PAYMENT */}

                  <div>

                    <span>
                      Payment
                    </span>

                    <strong>
                      {order.payment_method}
                    </strong>

                  </div>


                  {/* PAYMENT STATUS */}

                  <div>

                    <span>
                      Payment Status
                    </span>

                    <strong>
                      {order.payment_status}
                    </strong>

                  </div>


                  {/* DELIVERY ADDRESS */}

                  <div>

                    <span>
                      Delivery Address
                    </span>

                    <strong>
                      {order.address}
                    </strong>

                  </div>

                </div>


                {/* ================= TOTAL ================= */}

                <div className="my-order-total">

                  <span>
                    Total Amount
                  </span>

                  <strong>
                    ₹{Number(order.total_amount).toFixed(2)}
                  </strong>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default MyOrders;