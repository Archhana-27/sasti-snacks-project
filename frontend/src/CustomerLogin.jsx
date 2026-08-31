import { useState } from "react";
import "./CustomerLogin.css";

const API_URL = "http://127.0.0.1:8000";

function CustomerLogin({ onLoginSuccess, onClose }) {
  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // =============================
    // NAME VALIDATION
    // =============================

    if (isRegister && !form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    // =============================
    // MOBILE VALIDATION
    // =============================

    if (!form.mobile.trim()) {
      setError("Please enter your mobile number.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.mobile.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    // =============================
    // EMAIL VALIDATION
    // =============================

    if (isRegister && !form.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    // =============================
    // PASSWORD VALIDATION
    // =============================

    if (!form.password.trim()) {
      setError("Please enter your password.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      // =============================
      // API ENDPOINT
      // =============================

      const endpoint = isRegister
        ? `${API_URL}/customer/register`
        : `${API_URL}/customer/login`;

      // =============================
      // REQUEST DATA
      // =============================

      const requestBody = isRegister
        ? {
            name: form.name.trim(),
            mobile: form.mobile.trim(),
            email: form.email.trim(),
            password: form.password,
          }
        : {
            mobile: form.mobile.trim(),
            password: form.password,
          };

      // =============================
      // BACKEND REQUEST
      // =============================

      const response = await fetch(endpoint, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      // =============================
      // BACKEND ERROR
      // =============================

      if (!response.ok) {
        throw new Error(
          data.detail || "Something went wrong."
        );
      }

      // =============================
      // CUSTOMER DATA
      // =============================

      const customer = {
        id: data.id,
        name: data.name,
        mobile: data.mobile,
        email: data.email || "",
      };

      // =============================
      // SAVE CUSTOMER
      // =============================

      localStorage.setItem(
        "sasti_customer",
        JSON.stringify(customer)
      );

      // =============================
      // LOGIN SUCCESS
      // =============================

      if (onLoginSuccess) {
        onLoginSuccess(customer);
      }

    } catch (error) {
      console.error(
        "Customer Authentication Error:",
        error
      );

      setError(
        error.message ||
          "Unable to connect to the server."
      );

    } finally {
      setLoading(false);
    }
  };

  // =============================
  // SWITCH LOGIN / REGISTER
  // =============================

  const switchMode = () => {
    setIsRegister((previous) => !previous);

    setError("");

    setForm({
      name: "",
      mobile: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="customer-login-overlay">

      <div className="customer-login-card">

        {/* CLOSE BUTTON */}

        {onClose && (
          <button
            type="button"
            className="customer-login-close"
            onClick={onClose}
          >
            ×
          </button>
        )}

        {/* HEADER */}

        <div className="customer-login-header">

          <div className="customer-login-icon">
            👤
          </div>

          <h2>
            {isRegister
              ? "Create Account"
              : "Customer Login"}
          </h2>

          <p>
            {isRegister
              ? "Create your Sasti Snacks account"
              : "Login to continue shopping"}
          </p>

        </div>

        {/* FORM */}

        <form onSubmit={handleSubmit}>

          {/* NAME */}

          {isRegister && (
            <div className="customer-form-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                autoComplete="name"
              />

            </div>
          )}

          {/* MOBILE */}

          <div className="customer-form-group">

            <label>
              Mobile Number
            </label>

            <input
              type="tel"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              maxLength="10"
              inputMode="numeric"
              autoComplete="tel"
            />

          </div>

          {/* EMAIL */}

          {isRegister && (
            <div className="customer-form-group">

              <label>
                Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
              />

            </div>
          )}

          {/* PASSWORD */}

          <div className="customer-form-group">

            <label>
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete={
                isRegister
                  ? "new-password"
                  : "current-password"
              }
            />

          </div>

          {/* ERROR */}

          {error && (
            <div className="customer-login-error">
              ⚠️ {error}
            </div>
          )}

          {/* SUBMIT */}

          <button
            type="submit"
            className="customer-login-btn"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isRegister
              ? "Create Account"
              : "Login"}
          </button>

        </form>

        {/* SWITCH LOGIN / REGISTER */}

        <div className="customer-login-switch">

          <span>
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}
          </span>

          <button
            type="button"
            onClick={switchMode}
            disabled={loading}
          >
            {isRegister
              ? "Login"
              : "Create Account"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default CustomerLogin;