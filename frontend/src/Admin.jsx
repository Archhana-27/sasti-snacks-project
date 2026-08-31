import { useEffect, useState } from "react";
import "./Admin.css";

const API_URL = "http://127.0.0.1:8000";

const AdminIcon = ({ name, size = 18 }) => {
  const icons = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    box: <><path d="m21 8-9-5-9 5 9 5 9-5Z" /><path d="M3 8v8l9 5 9-5V8" /><path d="M12 13v8" /></>,
    cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M3 4h2l2.2 11h10.9L21 7H6" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    refresh: <><path d="M20 11a8 8 0 0 0-14.9-3L3 11" /><path d="M3 5v6h6" /><path d="M4 13a8 8 0 0 0 14.9 3L21 13" /><path d="M21 19v-6h-6" /></>,
    logout: <><path d="M10 17l5-5-5-5" /><path d="M15 12H3" /><path d="M21 19V5a2 2 0 0 0-2-2h-6" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    warning: <><path d="M10.3 3.5 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.5a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></>,
    blocked: <><circle cx="12" cy="12" r="9" /><path d="m5.6 5.6 12.8 12.8" /></>,
    revenue: <><circle cx="12" cy="12" r="9" /><path d="M15 8.5c-.7-.6-1.7-1-3-1-1.7 0-3 .8-3 2s1.1 1.8 3 2c1.9.2 3 .9 3 2.3 0 1.3-1.2 2.2-3 2.2-1.3 0-2.5-.4-3.2-1.1" /><path d="M12 6v12" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z" /></>,
    trash: <><path d="M3 6h18" /><path d="M8 6V4h8v2M19 6l-1 15H6L5 6" /><path d="M10 11v6M14 11v6" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    save: <><path d="M5 3h12l3 3v15H5z" /><path d="M8 3v6h8V3M8 21v-7h8v7" /></>,
    chef: <><path d="M6 11h12v9H6z" /><path d="M8 11V8a2 2 0 0 1 4 0v3M12 11V7a2 2 0 0 1 4 0v4M6 11V9a2 2 0 0 1 4 0" /></>,
    truck: <><path d="M3 6h11v10H3z" /><path d="M14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, verticalAlign: "middle" }}>
      {icons[name]}
    </svg>
  );
};


function Admin() {
  // =====================================================
  // AUTHENTICATION
  // =====================================================

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("adminToken")
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // =====================================================
  // DASHBOARD
  // =====================================================

  const [analytics, setAnalytics] = useState(null);

  // =====================================================
  // PRODUCTS
  // =====================================================

  const [products, setProducts] = useState([]);
  const [productLoading, setProductLoading] = useState(false);
  const [productError, setProductError] = useState("");

  // =====================================================
  // USERS
  // =====================================================

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  // =====================================================
  // ORDERS
  // =====================================================

  const [orders, setOrders] = useState([]);
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [newOrderNotification, setNewOrderNotification] =
    useState(false);

  // =====================================================
  // PAGE
  // =====================================================

  const [activePage, setActivePage] = useState("dashboard");

  // =====================================================
  // PRODUCT MODALS
  // =====================================================

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const emptyProduct = {
    name: "",
    category: "",
    description: "",
    price: "",
    stock: "",
    image_url: "",
    status: "active",
  };

  const [addForm, setAddForm] = useState(emptyProduct);
  const [editForm, setEditForm] = useState(emptyProduct);

  // IMAGE UPLOAD
  const [imageUploading, setImageUploading] = useState(false);

  // =====================================================
  // AUTH HEADER
  // =====================================================

  const getAuthHeaders = () => {
    const token = localStorage.getItem("adminToken");

    return {
      Authorization: `Bearer ${token}`,
    };
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const logout = () => {
    localStorage.removeItem("adminToken");
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setAnalytics(null);
    setProducts([]);
    setOrders([]);
    setUsers([]);
  };

  // =====================================================
  // ADMIN LOGIN
  // =====================================================

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoginError("");

    if (!username.trim() || !password) {
      setLoginError("Please enter username and password.");
      return;
    }

    try {
      setLoginLoading(true);

      const response = await fetch(`${API_URL}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Invalid admin username or password."
        );
      }

      localStorage.setItem("adminToken", data.token);

      setIsLoggedIn(true);
      setUsername("");
      setPassword("");
      setLoginError("");
    } catch (error) {
      console.error("Admin Login Error:", error);
      setLoginError(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  // =====================================================
  // LOAD DASHBOARD
  // =====================================================

  useEffect(() => {
    if (!isLoggedIn) return;

    fetchAnalytics();
    fetchProducts();
    fetchOrders();
    fetchUsers();

    // Refresh orders frequently so newly placed WhatsApp orders appear.
    const interval = setInterval(() => {
      fetchOrders(true);
      fetchAnalytics(true);
    }, 5000);

    return () => clearInterval(interval);
  }, [isLoggedIn]);

  // =====================================================
  // ANALYTICS
  // =====================================================

  const fetchAnalytics = async (silent = false) => {
    try {
      const response = await fetch(
        `${API_URL}/admin/analytics`,
        {
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to load analytics."
        );
      }

      setAnalytics(data);
    } catch (error) {
      if (!silent) {
        console.error("Analytics Error:", error);
      }
    }
  };

  // =====================================================
  // PRODUCTS
  // =====================================================

  const fetchProducts = async () => {
    try {
      setProductLoading(true);

      const response = await fetch(`${API_URL}/products`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to load products."
        );
      }

      setProducts(data);
      setProductError("");
    } catch (error) {
      console.error("Products Error:", error);
      setProductError(error.message);
    } finally {
      setProductLoading(false);
    }
  };

  // =====================================================
  // USERS
  // =====================================================

  const fetchUsers = async () => {
    try {
      setUsersLoading(true);

      /*
       * Current backend does not have a
       * /admin/customers endpoint.
       *
       * So this safely tries the endpoint.
       * Once backend endpoint exists, users
       * will automatically appear here.
       */

      const response = await fetch(
        `${API_URL}/admin/customers`,
        {
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 404) {
        setUsers([]);
        return;
      }

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to load users."
        );
      }

      setUsers(data);
    } catch (error) {
      console.error("Users Error:", error);
      setUsers([]);
    } finally {
      setUsersLoading(false);
    }
  };

  // =====================================================
  // ORDERS
  // =====================================================

  const fetchOrders = async (silent = false) => {
    try {
      if (!silent) {
        setOrderLoading(true);
      }

      const response = await fetch(
        `${API_URL}/admin/orders`,
        {
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to load orders."
        );
      }

      setOrders((previousOrders) => {
        if (
          previousOrders.length > 0 &&
          data.length > previousOrders.length
        ) {
          setNewOrderNotification(true);
        }

        return data;
      });

      setOrderError("");
    } catch (error) {
      console.error("Orders Error:", error);

      if (!silent) {
        setOrderError(error.message);
      }
    } finally {
      if (!silent) {
        setOrderLoading(false);
      }
    }
  };

  // =====================================================
  // ADD PRODUCT
  // =====================================================

  const openAddProduct = () => {
    setAddForm({
      ...emptyProduct,
    });

    setShowAddProduct(true);
  };

  const closeAddProduct = () => {
    setShowAddProduct(false);
    setAddForm({
      ...emptyProduct,
    });
  };

  const handleAddChange = (e) => {
    const { name, value } = e.target;

    setAddForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // =====================================================
  // PRODUCT IMAGE UPLOAD
  // =====================================================

  const uploadProductImage = async (file, formType) => {
    if (!file) return;

    try {
      setImageUploading(true);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        `${API_URL}/products/upload-image`,
        {
          method: "POST",
          headers: getAuthHeaders(),
          body: formData,
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to upload product image."
        );
      }

      const imageUrl =
        data.image_url ||
        data.url ||
        data.file_url;

      if (!imageUrl) {
        throw new Error(
          "Image uploaded, but backend did not return image URL."
        );
      }

      if (formType === "add") {
        setAddForm((current) => ({
          ...current,
          image_url: imageUrl,
        }));
      } else {
        setEditForm((current) => ({
          ...current,
          image_url: imageUrl,
        }));
      }
    } catch (error) {
      console.error("Image Upload Error:", error);
      alert(error.message || "Unable to upload image.");
    } finally {
      setImageUploading(false);
    }
  };

  const getProductImageSrc = (imageUrl) => {
    if (!imageUrl) return "";

    if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
      return imageUrl;
    }

    if (imageUrl.startsWith("/")) {
      return `${API_URL}${imageUrl}`;
    }

    return `${API_URL}/${imageUrl}`;
  };

  const addProduct = async (e) => {
    e.preventDefault();

    if (
      !addForm.name.trim() ||
      !addForm.category.trim() ||
      !addForm.description.trim() ||
      addForm.price === ""
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products`,
        {
          method: "POST",
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: addForm.name.trim(),
            category: addForm.category.trim(),
            description: addForm.description.trim(),
            price: Number(addForm.price),
            stock: Number(addForm.stock || 0),
            image_url: addForm.image_url || null,
            status: addForm.status,
          }),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to add product."
        );
      }

      alert("Product added successfully.");

      closeAddProduct();
      fetchProducts();
      fetchAnalytics();
    } catch (error) {
      console.error("Add Product Error:", error);
      alert(error.message);
    }
  };

  // =====================================================
  // EDIT PRODUCT
  // =====================================================

  const openEditProduct = (product) => {
    setEditingProduct(product);

    setEditForm({
      name: product.name || "",
      category: product.category || "",
      description: product.description || "",
      price: product.price ?? "",
      stock: product.stock ?? 0,
      image_url: product.image_url || "",
      status: product.status || "active",
    });
  };

  const closeEditProduct = () => {
    setEditingProduct(null);

    setEditForm({
      ...emptyProduct,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const saveProductChanges = async (e) => {
    e.preventDefault();

    if (
      !editForm.name.trim() ||
      !editForm.category.trim() ||
      !editForm.description.trim() ||
      editForm.price === ""
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products/${editingProduct.id}`,
        {
          method: "PUT",
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: editForm.name.trim(),
            category: editForm.category.trim(),
            description: editForm.description.trim(),
            price: Number(editForm.price),
            stock: Number(editForm.stock || 0),
            image_url: editForm.image_url || null,
            status: editForm.status,
          }),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to update product."
        );
      }

      alert("Product updated successfully.");

      closeEditProduct();
      fetchProducts();
      fetchAnalytics();
    } catch (error) {
      console.error("Update Product Error:", error);
      alert(error.message);
    }
  };

  // =====================================================
  // PRODUCT STATUS
  // =====================================================

  const toggleProductStatus = async (product) => {
    const newStatus =
      product.status === "inactive"
        ? "active"
        : "inactive";

    try {
      const response = await fetch(
        `${API_URL}/products/${product.id}/status?status=${newStatus}`,
        {
          method: "PATCH",
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to update status."
        );
      }

      fetchProducts();
      fetchAnalytics();
    } catch (error) {
      console.error("Status Error:", error);
      alert(error.message);
    }
  };

  // =====================================================
  // STOCK UPDATE
  // =====================================================

  const updateStock = async (product) => {
    const newStock = window.prompt(
      `Enter stock for ${product.name}:`,
      product.stock ?? 0
    );

    if (newStock === null) return;

    const stockNumber = Number(newStock);

    if (
      !Number.isInteger(stockNumber) ||
      stockNumber < 0
    ) {
      alert("Stock must be a valid number greater than or equal to 0.");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products/${product.id}/stock?stock=${stockNumber}`,
        {
          method: "PATCH",
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to update stock."
        );
      }

      fetchProducts();
      fetchAnalytics();
    } catch (error) {
      console.error("Stock Update Error:", error);
      alert(error.message);
    }
  };

  // =====================================================
  // DELETE PRODUCT
  // =====================================================

  const deleteProduct = async (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${name}"?`
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/products/${id}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to delete product."
        );
      }

      alert("Product deleted successfully.");

      fetchProducts();
      fetchAnalytics();
    } catch (error) {
      console.error("Delete Product Error:", error);
      alert(error.message);
    }
  };

  // =====================================================
  // ACCEPT ORDER
  // =====================================================

  const acceptOrder = async (orderId) => {
    try {
      const response = await fetch(
        `${API_URL}/admin/orders/${orderId}/accept`,
        {
          method: "PATCH",
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to accept order."
        );
      }

      fetchOrders();
      fetchAnalytics();
      setNewOrderNotification(false);
    } catch (error) {
      console.error("Accept Order Error:", error);
      alert(error.message);
    }
  };

  // =====================================================
  // UPDATE ORDER STATUS
  // =====================================================

  const updateOrderStatus = async (
    orderId,
    newStatus
  ) => {
    try {
      const response = await fetch(
        `${API_URL}/admin/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (response.status === 401) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to update order status."
        );
      }

      fetchOrders();
      fetchAnalytics();
    } catch (error) {
      console.error("Order Status Error:", error);
      alert(error.message);
    }
  };

  // =====================================================
  // REFRESH
  // =====================================================

  const refreshDashboard = () => {
    fetchAnalytics();
    fetchProducts();
    fetchOrders();
    fetchUsers();
    setNewOrderNotification(false);
  };

  // =====================================================
  // STATUS LABEL
  // =====================================================

  const getStatusLabel = (status) => {
    switch (status) {
      case "pending":
        return <><AdminIcon name="warning" size={15} /> Pending</>;

      case "confirmed":
        return <>Confirmed</>;

      case "preparing":
        return <>Preparing</>;

      case "out_for_delivery":
        return <>Out for Delivery</>;

      case "delivered":
        return <>Delivered</>;

      case "cancelled":
        return <><AdminIcon name="close" size={15} /> Cancelled</>;

      default:
        return status;
    }
  };

  // =====================================================
  // LOGIN PAGE
  // =====================================================

  if (!isLoggedIn) {
    return (
      <div className="admin-page">

        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >

          <div
            style={{
              width: "100%",
              maxWidth: "430px",
              background: "white",
              padding: "35px",
              borderRadius: "20px",
              boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
            }}
          >

            <div
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >

              <div
                style={{
                  marginBottom: "10px",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <AdminIcon name="dashboard" size={42} />
              </div>

              <h1
                style={{
                  color: "#0756a5",
                  marginBottom: "8px",
                }}
              >
                Sasti Snacks
              </h1>

              <p
                style={{
                  color: "#0e0e0e",
                  marginTop: "45px",
                  
                }}
              >
                Admin Login
              </p>

            </div>

            <form onSubmit={handleLogin}>

              <div className="admin-form-group">
                <label>Username</label>

                <input
                  type="text"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  placeholder="Enter admin username"
                />
              </div>

              <div className="admin-form-group">
                <label>Password</label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Enter admin password"
                />
              </div>

              {loginError && (
                <div
                  style={{
                    background: "#ffebee",
                    color: "#c62828",
                    padding: "12px",
                    borderRadius: "8px",
                    marginBottom: "15px",
                    fontSize: "14px",
                  }}
                >
                   {loginError}
                </div>
              )}

              <button
                type="submit"
                className="save-btn"
                disabled={loginLoading}
                style={{
                  width: "100%",
                  padding: "14px",
                }}
              >
                {loginLoading
                  ? "Logging in..."
                  : <><AdminIcon name="lock" size={17} /> Login</>}
              </button>

            </form>

          </div>

        </div>

      </div>
    );
  }

  // =====================================================
  // DASHBOARD
  // =====================================================

  return (
    <div className="admin-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="admin-header">

        <div>
          <h1><AdminIcon name="dashboard" size={25} /> Sasti Snacks Admin</h1>

          <p>
            Product, Stock, Customer & Order Management
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
          }}
        >

          <button
            className="refresh-btn"
            onClick={refreshDashboard}
          >
            <><AdminIcon name="refresh" size={17} /> Refresh</>
          </button>

          <button
            className="delete-btn"
            onClick={logout}
          >
            <><AdminIcon name="logout" size={17} /> Logout</>
          </button>

        </div>

      </header>

      {/* =================================================
          NAVIGATION
      ================================================= */}

      <nav
        style={{
          display: "flex",
          gap: "10px",
          padding: "15px 20px",
          overflowX: "auto",
          background: "white",
          borderBottom: "1px solid #ddd",
        }}
      >

        <button
          className={
            activePage === "dashboard"
              ? "save-btn"
              : "cancel-btn"
          }
          onClick={() => setActivePage("dashboard")}
        >
          <><AdminIcon name="dashboard" size={16} /> Dashboard</>
        </button>

        <button
          className={
            activePage === "products"
              ? "save-btn"
              : "cancel-btn"
          }
          onClick={() => setActivePage("products")}
        >
          <><AdminIcon name="box" size={16} /> Products</>
        </button>

        <button
          className={
            activePage === "orders"
              ? "save-btn"
              : "cancel-btn"
          }
          onClick={() => setActivePage("orders")}
        >
          <><AdminIcon name="cart" size={16} /> Orders</>
        </button>

        <button
          className={
            activePage === "users"
              ? "save-btn"
              : "cancel-btn"
          }
          onClick={() => setActivePage("users")}
        >
          <><AdminIcon name="users" size={16} /> Users</>
        </button>

      </nav>

      {/* =================================================
          NEW ORDER NOTIFICATION
      ================================================= */}

      {newOrderNotification && (
        <div
          style={{
            margin: "20px",
            padding: "18px 22px",
            borderRadius: "12px",
            background: "#fff3cd",
            border: "1px solid #ffc107",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >

          <strong>
            <><AdminIcon name="bell" size={18} /> New order received!</>
          </strong>

          <button
            onClick={() =>
              setNewOrderNotification(false)
            }
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "20px",
            }}
          >
            ×
          </button>

        </div>
      )}

      {/* =================================================
          DASHBOARD PAGE
      ================================================= */}

      {activePage === "dashboard" && (

        <section className="admin-section">

          <div className="admin-section-header">

            <div>
              <span className="admin-label">
                OVERVIEW
              </span>

              <h2>Dashboard</h2>

              <p>
                Welcome to Sasti Snacks Admin Panel.
              </p>
            </div>

          </div>

          <div className="admin-summary">

            <div className="summary-card">
              <span><AdminIcon name="box" size={23} /></span>

              <div>
                <p>Total Products</p>
                <h2>
                  {analytics?.total_products ??
                    products.length}
                </h2>
              </div>
            </div>

            <div className="summary-card">
              <span><AdminIcon name="revenue" size={23} /></span>

              <div>
                <p>Active Products</p>
                <h2>
                  {analytics?.active_products ?? 0}
                </h2>
              </div>
            </div>

            <div className="summary-card">
              <span><AdminIcon name="warning" size={23} /></span>

              <div>
                <p>Low Stock</p>
                <h2>
                  {analytics?.low_stock_products ?? 0}
                </h2>
              </div>
            </div>

            <div className="summary-card">
              <span><AdminIcon name="blocked" size={23} /></span>

              <div>
                <p>Out of Stock</p>
                <h2>
                  {analytics?.out_of_stock_products ?? 0}
                </h2>
              </div>
            </div>

            <div className="summary-card">
              <span><AdminIcon name="cart" size={23} /></span>

              <div>
                <p>Pending Orders</p>
                <h2>
                  {analytics?.pending_orders ?? 0}
                </h2>
              </div>
            </div>

            <div className="summary-card">
              <span><AdminIcon name="revenue" size={23} /></span>

              <div>
                <p>Total Revenue</p>
                <h2>
                  ₹{analytics?.total_revenue ?? 0}
                </h2>
              </div>
            </div>

          </div>

        </section>
      )}

      {/* =================================================
          PRODUCTS PAGE
      ================================================= */}

      {activePage === "products" && (

        <section className="admin-section">

          <div className="admin-section-header">

            <div>
              <span className="admin-label">
                PRODUCT MANAGEMENT
              </span>

              <h2>All Products</h2>

              <p>
                Manage products and stock.
              </p>
            </div>

            <button
              className="add-product-btn"
              onClick={openAddProduct}
            >
              <><AdminIcon name="plus" size={16} /> Add Product</>
            </button>

          </div>

          {productLoading && (
            <div className="admin-message">
              <h3>Loading products...</h3>
            </div>
          )}

          {productError && (
            <div className="admin-error">
              {productError}
            </div>
          )}

          {!productLoading &&
            products.length === 0 && (
              <div className="admin-message">
                <h3>No products found.</h3>
              </div>
            )}

          {!productLoading &&
            products.length > 0 && (

              <div className="products-table-wrapper">

                <table className="products-table">

                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {products.map((product) => (

                      <tr key={product.id}>

                        <td>
                          <strong>
                            #{product.id}
                          </strong>
                        </td>

                        <td>
                          <strong>
                            {product.name}
                          </strong>
                        </td>

                        <td>
                          <span className="category-badge">
                            {product.category}
                          </span>
                        </td>

                        <td>
                          <strong className="price-cell">
                            ₹{product.price}
                          </strong>
                        </td>

                        <td>

                          <button
                            type="button"
                            onClick={() =>
                              updateStock(product)
                            }
                            style={{
                              border: "none",
                              background:
                                product.stock <= 5
                                  ? "#fff3cd"
                                  : "#e8f5e9",
                              color:
                                product.stock <= 5
                                  ? "#856404"
                                  : "#2e7d32",
                              padding:
                                "8px 12px",
                              borderRadius:
                                "8px",
                              fontWeight: "700",
                              cursor:
                                "pointer",
                            }}
                            title="Click to update stock"
                          >
                            {product.stock ?? 0}
                          </button>

                        </td>

                        <td>

                          <button
                            type="button"
                            className={
                              product.status ===
                              "inactive"
                                ? "status-badge inactive"
                                : "status-badge active"
                            }
                            onClick={() =>
                              toggleProductStatus(
                                product
                              )
                            }
                          >
                            {product.status ===
                            "inactive"
                              ? <><AdminIcon name="close" size={14} /> Inactive</>
                              : <><AdminIcon name="check" size={14} /> Active</>}
                          </button>

                        </td>

                        <td>

                          <div className="action-buttons">

                            <button
                              className="edit-btn"
                              onClick={() =>
                                openEditProduct(
                                  product
                                )
                              }
                            >
                              <><AdminIcon name="edit" size={15} /> Edit</>
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() =>
                                deleteProduct(
                                  product.id,
                                  product.name
                                )
                              }
                            >
                              <><AdminIcon name="trash" size={15} /> Delete</>
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>
            )}

        </section>
      )}

      {/* =================================================
          ORDERS PAGE
      ================================================= */}

      {activePage === "orders" && (

        <section className="admin-section">

          <div className="admin-section-header">

            <div>
              <span className="admin-label">
                ORDER MANAGEMENT
              </span>

              <h2>Customer Orders</h2>

              <p>
                Accept and update customer orders.
              </p>
            </div>

            <div className="order-count">
              {orders.length} Orders
            </div>

          </div>

          {orderLoading && (
            <div className="admin-message">
              <h3>Loading orders...</h3>
            </div>
          )}

          {orderError && (
            <div className="admin-error">
              {orderError}
            </div>
          )}

          {!orderLoading &&
            orders.length === 0 && (
              <div className="admin-message">
                <h3>No orders found.</h3>
              </div>
            )}

          {!orderLoading &&
            orders.length > 0 && (

              <div className="orders-table-wrapper">

                <table className="orders-table">

                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Mobile</th>
                      <th>Address</th>
                      <th>Products</th>
                      <th>Status</th>
                      <th>Total</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {orders.map((order) => (

                      <tr key={order.order_id}>

                        <td>
                          <strong>
                            #{order.order_id}
                          </strong>
                        </td>

                        <td>
                          {order.customer_name}
                        </td>

                        <td>
                          {order.mobile}
                        </td>

                        <td className="address-cell">
                          {order.address}
                        </td>

                        <td>

                          <div className="order-products">

                            {order.items?.map(
                              (item, index) => (

                                <div
                                  className="order-product"
                                  key={index}
                                >

                                  <strong>
                                    {
                                      item.product_name
                                    }
                                  </strong>

                                  <span>
                                    ×{" "}
                                    {item.quantity}
                                  </span>

                                  <small>
                                    ₹
                                    {
                                      item.subtotal
                                    }
                                  </small>

                                </div>
                              )
                            )}

                          </div>

                        </td>

                        <td>

                          <span
                            className="status-badge active"
                            style={{
                              whiteSpace:
                                "nowrap",
                            }}
                          >
                            {getStatusLabel(
                              order.status
                            )}
                          </span>

                        </td>

                        <td>
                          <strong className="order-total">
                            ₹{order.total_amount}
                          </strong>
                        </td>

                        <td>

                          <div
                            style={{
                              display:
                                "flex",
                              flexDirection:
                                "column",
                              gap: "8px",
                              minWidth:
                                "160px",
                            }}
                          >

                            {order.status ===
                              "pending" && (

                              <button
                                className="save-btn"
                                onClick={() =>
                                  acceptOrder(
                                    order.order_id
                                  )
                                }
                              >
                                Accept
                              </button>
                            )}

                            {order.status ===
                              "confirmed" && (

                              <select
                                value={
                                  order.status
                                }
                                onChange={(e) =>
                                  updateOrderStatus(
                                    order.order_id,
                                    e.target
                                      .value
                                  )
                                }
                              >
                                <option value="confirmed">
                                  <>Confirmed</>
                                </option>

                                <option value="preparing">
                                  <>Preparing</>
                                </option>
                              </select>
                            )}

                            {order.status ===
                              "preparing" && (

                              <select
                                value={
                                  order.status
                                }
                                onChange={(e) =>
                                  updateOrderStatus(
                                    order.order_id,
                                    e.target
                                      .value
                                  )
                                }
                              >
                                <option value="preparing">
                                  <>Preparing</>
                                </option>

                                <option value="out_for_delivery">
                                  <>Out for Delivery</>
                                </option>
                              </select>
                            )}

                            {order.status ===
                              "out_for_delivery" && (

                              <select
                                value={
                                  order.status
                                }
                                onChange={(e) =>
                                  updateOrderStatus(
                                    order.order_id,
                                    e.target
                                      .value
                                  )
                                }
                              >
                                <option value="out_for_delivery">
                                  <>Out for Delivery</>
                                </option>

                                <option value="delivered">
                                  <>Delivered</>
                                </option>
                              </select>
                            )}

                            {order.status ===
                              "delivered" && (

                              <span
                                style={{
                                  padding:
                                    "9px 12px",
                                  borderRadius:
                                    "8px",
                                  background:
                                    "#e8f5e9",
                                  color:
                                    "#2e7d32",
                                  fontWeight:
                                    "600",
                                }}
                              >
                                <>Delivered</>
                              </span>
                            )}

                            {order.status ===
                              "cancelled" && (

                              <span
                                style={{
                                  padding:
                                    "9px 12px",
                                  borderRadius:
                                    "8px",
                                  background:
                                    "#ffebee",
                                  color:
                                    "#c62828",
                                  fontWeight:
                                    "600",
                                }}
                              >
                                <><AdminIcon name="close" size={15} /> Cancelled</>
                              </span>
                            )}

                          </div>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>
            )}

        </section>
      )}

      {/* =================================================
          USERS PAGE
      ================================================= */}

      {activePage === "users" && (

        <section className="admin-section">

          <div className="admin-section-header">

            <div>
              <span className="admin-label">
                CUSTOMER MANAGEMENT
              </span>

              <h2>Users</h2>

              <p>
                Customer name, phone number and email.
              </p>
            </div>

          </div>

          {usersLoading && (
            <div className="admin-message">
              <h3>Loading users...</h3>
            </div>
          )}

          {!usersLoading &&
            users.length === 0 && (
              <div className="admin-message">

                <h3>
                  No users available.
                </h3>

                <p>
                  Your current backend does not
                  have the admin customers endpoint
                  yet.
                </p>

              </div>
            )}

          {!usersLoading &&
            users.length > 0 && (

              <div className="products-table-wrapper">

                <table className="products-table">

                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Email</th>
                    </tr>
                  </thead>

                  <tbody>

                    {users.map((user) => (

                      <tr key={user.id}>

                        <td>
                          <strong>
                            {user.name}
                          </strong>
                        </td>

                        <td>
                          {user.mobile}
                        </td>

                        <td>
                          {user.email || "-"}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>
            )}

        </section>
      )}

      {/* =================================================
          ADD PRODUCT MODAL
      ================================================= */}

      {showAddProduct && (

        <div
          className="admin-modal-overlay"
          onClick={closeAddProduct}
        >

          <div
            className="admin-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="modal-header">

              <div>
                <span className="admin-label">
                  ADD PRODUCT
                </span>

                <h2>New Product</h2>
              </div>

              <button
                className="modal-close"
                onClick={closeAddProduct}
              >
                ×
              </button>

            </div>

            <form onSubmit={addProduct}>

              <div className="form-row">

                <div className="admin-form-group">
                  <label>Product Name</label>

                  <input
                    type="text"
                    name="name"
                    value={addForm.name}
                    onChange={handleAddChange}
                    placeholder="Enter product name"
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Category</label>

                  <input
                    type="text"
                    name="category"
                    value={addForm.category}
                    onChange={handleAddChange}
                    placeholder="Example: Mixture"
                    required
                  />
                </div>

              </div>

              <div className="admin-form-group">

                <label>Description</label>

                <textarea
                  name="description"
                  value={addForm.description}
                  onChange={handleAddChange}
                  placeholder="Enter product description"
                  rows="4"
                  required
                />

              </div>

              <div className="form-row">

                <div className="admin-form-group">

                  <label>Price</label>

                  <input
                    type="number"
                    name="price"
                    value={addForm.price}
                    onChange={handleAddChange}
                    min="0"
                    required
                  />

                </div>

                <div className="admin-form-group">

                  <label>Stock</label>

                  <input
                    type="number"
                    name="stock"
                    value={addForm.stock}
                    onChange={handleAddChange}
                    min="0"
                    placeholder="Enter stock"
                  />

                </div>

              </div>

              <div className="admin-form-group">

                <label>Product Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    uploadProductImage(
                      e.target.files?.[0],
                      "add"
                    )
                  }
                  disabled={imageUploading}
                />

                {imageUploading && (
                  <small>Uploading image...</small>
                )}

                {addForm.image_url && (
                  <img
                    src={getProductImageSrc(addForm.image_url)}
                    alt="Product Preview"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginTop: "10px",
                    }}
                  />
                )}

              </div>

              <div className="admin-form-group">

                <label>Product Status</label>

                <select
                  name="status"
                  value={addForm.status}
                  onChange={handleAddChange}
                >
                  <option value="active">
                    Active
                  </option>

                  <option value="inactive">
                    Inactive
                  </option>
                </select>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeAddProduct}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                >
                  <><AdminIcon name="plus" size={16} /> Add Product</>
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* =================================================
          EDIT PRODUCT MODAL
      ================================================= */}

      {editingProduct && (

        <div
          className="admin-modal-overlay"
          onClick={closeEditProduct}
        >

          <div
            className="admin-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="modal-header">

              <div>

                <span className="admin-label">
                  EDIT PRODUCT
                </span>

                <h2>
                  Edit #{editingProduct.id}
                </h2>

              </div>

              <button
                className="modal-close"
                onClick={closeEditProduct}
              >
                ×
              </button>

            </div>

            <form onSubmit={saveProductChanges}>

              <div className="form-row">

                <div className="admin-form-group">

                  <label>Product Name</label>

                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleEditChange}
                    required
                  />

                </div>

                <div className="admin-form-group">

                  <label>Category</label>

                  <input
                    type="text"
                    name="category"
                    value={editForm.category}
                    onChange={handleEditChange}
                    required
                  />

                </div>

              </div>

              <div className="admin-form-group">

                <label>Description</label>

                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={handleEditChange}
                  rows="4"
                  required
                />

              </div>

              <div className="form-row">

                <div className="admin-form-group">

                  <label>Price</label>

                  <input
                    type="number"
                    name="price"
                    value={editForm.price}
                    onChange={handleEditChange}
                    min="0"
                    required
                  />

                </div>

                <div className="admin-form-group">

                  <label>Stock</label>

                  <input
                    type="number"
                    name="stock"
                    value={editForm.stock}
                    onChange={handleEditChange}
                    min="0"
                    required
                  />

                </div>

              </div>

              <div className="admin-form-group">

                <label>Product Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    uploadProductImage(
                      e.target.files?.[0],
                      "edit"
                    )
                  }
                  disabled={imageUploading}
                />

                {imageUploading && (
                  <small>Uploading image...</small>
                )}

                {editForm.image_url && (
                  <img
                    src={getProductImageSrc(editForm.image_url)}
                    alt="Product Preview"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginTop: "10px",
                    }}
                  />
                )}

              </div>

              <div className="admin-form-group">

                <label>Product Status</label>

                <select
                  name="status"
                  value={editForm.status}
                  onChange={handleEditChange}
                >

                  <option value="active">
                    Active
                  </option>

                  <option value="inactive">
                    Inactive
                  </option>

                </select>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeEditProduct}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                >
                  <><AdminIcon name="save" size={15} /> Save Changes</>
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Admin;