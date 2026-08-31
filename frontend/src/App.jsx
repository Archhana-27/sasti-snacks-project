import { useEffect, useState } from "react";
import {
  Menu, User, Package, ShoppingCart, Search, Star, CheckCircle,
  Truck, ChefHat, Circle, XCircle, Utensils, Leaf, Ban, Users,
  Scale, Salad, Phone, MessageCircle, Mail, MapPin
} from "lucide-react";

import logo from "./assets/sasti-logo.jpeg";

import snack1 from "./assets/snack1.jpeg";
import snack2 from "./assets/snack2.jpeg";
import snack3 from "./assets/snack3.jpeg";
import snack4 from "./assets/snack4.jpeg";
import snack5 from "./assets/snack5.jpeg";
import snack6 from "./assets/snack6.jpeg";
import snack7 from "./assets/snack7.jpeg";
import snack8 from "./assets/snack8.jpeg";
import snack9 from "./assets/snack9.jpeg";
import snack10 from "./assets/snack10.jpeg";
import snack11 from "./assets/snack11.jpeg";
import snack12 from "./assets/snack12.jpeg";
import snack13 from "./assets/snack13.jpeg";
import snack14 from "./assets/snack14.jpeg";
import snack15 from "./assets/snack15.jpeg";
import snack16 from "./assets/snack16.jpeg";
import snack17 from "./assets/snack17.jpeg";
import snack18 from "./assets/snack18.jpeg";
import snack19 from "./assets/snack19.jpeg";
import snack20 from "./assets/snack20.jpeg";
import handMurukku from "./assets/Hand Murukku.jpeg";


import "./App.css";
import CustomerLogin from "./CustomerLogin.jsx";
import MyOrders from "./MyOrders.jsx";

const API_URL = "http://127.0.0.1:8000";
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // =====================================================
  // CUSTOMER LOGIN
  // =====================================================

  const [showCustomerLogin, setShowCustomerLogin] = useState(false);

  const [loggedInCustomer, setLoggedInCustomer] = useState(() => {
    try {
      const savedCustomer = localStorage.getItem("sasti_customer");
      return savedCustomer ? JSON.parse(savedCustomer) : null;
    } catch (error) {
      console.error("Customer Login Restore Error:", error);
      return null;
    }
  });

  const [snacks, setSnacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // SEARCH + CATEGORY FILTER
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);

  // =====================================================
  // ORDER TRACKING
  // =====================================================

  const [trackedOrderId, setTrackedOrderId] = useState(
    () => localStorage.getItem("sasti_order_id") || ""
  );
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // =====================================================
  // LOCAL PRODUCT DETAILS
  // =====================================================

  const localProducts = [
    {
      id: 1,
      name: "Kara Sev",
      category: "Sev",
      image: snack1,
      weight: "250g",
      servingSize: "100g",
      energy: "520 kcal",
      protein: "8g",
      carbohydrate: "55g",
      fat: "28g",
      ingredients:
        "Gram flour, rice flour, chilli, salt, spices and edible oil",
      rating: "4.6",
      reviews: "128 Reviews",
      description:
        "Crispy and spicy kara sev made with quality gram flour and traditional spices.",
      description2:
        "Perfectly crunchy and flavourful, making it an ideal tea-time snack.",
      description3:
        "A classic South Indian savoury snack for every occasion.",
    },
    {
      id: 2,
      name: "Murukku",
      category: "Murukku",
      image: snack2,
      weight: "250g",
      servingSize: "100g",
      energy: "480 kcal",
      protein: "7g",
      carbohydrate: "62g",
      fat: "22g",
      ingredients:
        "Rice flour, urad dal flour, cumin, salt and edible oil",
      rating: "4.7",
      reviews: "156 Reviews",
      description:
        "Traditional crunchy murukku prepared using rice flour and urad dal.",
      description2:
        "Light, crispy and seasoned with aromatic spices for a delicious taste.",
      description3:
        "A timeless South Indian favourite enjoyed by all age groups.",
    },
    {
      id: 3,
      name: "Mixture",
      category: "Mixture",
      image: snack3,
      weight: "250g",
      servingSize: "100g",
      energy: "500 kcal",
      protein: "9g",
      carbohydrate: "52g",
      fat: "27g",
      ingredients:
        "Gram flour, peanuts, sev, boondi, spices and edible oil",
      rating: "4.7",
      reviews: "214 Reviews",
      description:
        "A crunchy combination of sev, boondi, peanuts and traditional spices.",
      description2:
        "Every handful offers a delicious mix of textures and savoury flavours.",
      description3:
        "Perfect for sharing with family and friends during snack time.",
    },
    {
      id: 4,
      name: "Thattai",
      category: "Traditional",
      image: snack4,
      weight: "250g",
      servingSize: "100g",
      energy: "470 kcal",
      protein: "6g",
      carbohydrate: "64g",
      fat: "20g",
      ingredients:
        "Rice flour, urad dal, chilli, sesame and edible oil",
      rating: "4.5",
      reviews: "98 Reviews",
      description:
        "Crispy traditional thattai made with rice flour and aromatic spices.",
      description2:
        "Crunchy with a delicious blend of chilli and sesame flavours.",
      description3:
        "A classic festive snack that goes perfectly with tea or coffee.",
    },
    {
      id: 5,
      name: "Ribbon Pakoda",
      category: "Pakoda",
      image: snack5,
      weight: "250g",
      servingSize: "100g",
      energy: "510 kcal",
      protein: "8g",
      carbohydrate: "57g",
      fat: "27g",
      ingredients:
        "Gram flour, rice flour, chilli, salt and edible oil",
      rating: "4.6",
      reviews: "119 Reviews",
      description:
        "Thin and crispy ribbon-shaped pakoda prepared with gram flour.",
      description2:
        "Spiced with chilli for a delicious savoury and crunchy bite.",
      description3:
        "A popular South Indian snack perfect for evening tea time.",
    },
    {
      id: 6,
      name: "Omapodi",
      category: "Sev",
      image: snack6,
      weight: "250g",
      servingSize: "100g",
      energy: "500 kcal",
      protein: "8g",
      carbohydrate: "58g",
      fat: "26g",
      ingredients:
        "Gram flour, ajwain, salt, chilli and edible oil",
      rating: "4.6",
      reviews: "87 Reviews",
      description:
        "Fine and crispy omapodi prepared with gram flour and aromatic ajwain.",
      description2:
        "Its delicate crunch and mild spice make it easy to enjoy.",
      description3:
        "A versatile snack that can also be added to traditional mixtures.",
    },
    {
      id: 7,
      name: "Kara Boondi",
      category: "Mixture",
      image: snack7,
      weight: "250g",
      servingSize: "100g",
      energy: "510 kcal",
      protein: "8g",
      carbohydrate: "55g",
      fat: "28g",
      ingredients:
        "Gram flour, chilli, curry leaves, spices and edible oil",
      rating: "4.7",
      reviews: "143 Reviews",
      description:
        "Crunchy kara boondi prepared with gram flour and traditional spices.",
      description2:
        "Curry leaves and chilli add a delicious South Indian flavour.",
      description3:
        "Enjoy it directly or use it to make your favourite mixture.",
    },
    {
      id: 8,
      name: "Masala Peanuts",
      category: "Nuts",
      image: snack8,
      weight: "250g",
      servingSize: "100g",
      energy: "560 kcal",
      protein: "20g",
      carbohydrate: "28g",
      fat: "42g",
      ingredients:
        "Peanuts, gram flour, chilli, salt and spices",
      rating: "4.8",
      reviews: "175 Reviews",
      description:
        "Crunchy peanuts coated with a delicious blend of gram flour and spices.",
      description2:
        "Rich, savoury and spicy with a satisfying crunchy texture.",
      description3:
        "A perfect snack for travel, tea time or casual munching.",
    },
    {
      id: 9,
      name: "Pepper Sev",
      category: "Sev",
      image: snack9,
      weight: "250g",
      servingSize: "100g",
      energy: "520 kcal",
      protein: "8g",
      carbohydrate: "55g",
      fat: "28g",
      ingredients:
        "Gram flour, black pepper, salt and edible oil",
      rating: "4.6",
      reviews: "91 Reviews",
      description:
        "Crispy sev enhanced with the bold flavour of freshly ground pepper.",
      description2:
        "The perfect balance of crunch, spice and savoury flavour.",
      description3:
        "A delicious snack for anyone who enjoys a peppery kick.",
    },
    {
      id: 10,
      name: "Garlic Mixture",
      category: "Mixture",
      image: snack10,
      weight: "250g",
      servingSize: "100g",
      energy: "510 kcal",
      protein: "9g",
      carbohydrate: "50g",
      fat: "29g",
      ingredients:
        "Gram flour, garlic, peanuts, spices and edible oil",
      rating: "4.7",
      reviews: "134 Reviews",
      description:
        "Crunchy mixture blended with the rich and aromatic flavour of garlic.",
      description2:
        "Peanuts and savoury ingredients create a delicious combination.",
      description3:
        "A flavourful choice for garlic lovers and spicy snack fans.",
    },
    {
      id: 11,
      name: "Seedai",
      category: "Traditional",
      image: snack11,
      weight: "250g",
      servingSize: "100g",
      energy: "475 kcal",
      protein: "7g",
      carbohydrate: "62g",
      fat: "21g",
      ingredients:
        "Rice flour, urad dal, butter, salt and edible oil",
      rating: "4.6",
      reviews: "76 Reviews",
      description:
        "Traditional crunchy seedai prepared with rice flour and urad dal.",
      description2:
        "Small crispy bites with a delicious traditional savoury taste.",
      description3:
        "A popular South Indian snack enjoyed during festive occasions.",
    },
    {
      id: 12,
      name: "Pepper Cashews",
      category: "Nuts",
      image: snack12,
      weight: "200g",
      servingSize: "100g",
      energy: "550 kcal",
      protein: "18g",
      carbohydrate: "30g",
      fat: "43g",
      ingredients:
        "Cashews, black pepper, salt and edible oil",
      rating: "4.8",
      reviews: "102 Reviews",
      description:
        "Premium cashews coated with aromatic black pepper and seasoning.",
      description2:
        "Crunchy, rich and savoury with a delicious pepper flavour.",
      description3:
        "A premium snack suitable for special occasions and gifting.",
    },
    {
      id: 13,
      name: "Nippattu",
      category: "Traditional",
      image: snack13,
      weight: "250g",
      servingSize: "100g",
      energy: "490 kcal",
      protein: "8g",
      carbohydrate: "58g",
      fat: "24g",
      ingredients:
        "Rice flour, peanuts, chilli, sesame and spices",
      rating: "4.5",
      reviews: "69 Reviews",
      description:
        "Crispy round nippattu prepared with rice flour, peanuts and spices.",
      description2:
        "Crunchy with a wonderful combination of chilli and sesame.",
      description3:
        "A traditional savoury snack perfect for tea-time enjoyment.",
    },
    {
      id: 14,
      name: "Chilli Murukku",
      category: "Murukku",
      image: snack14,
      weight: "250g",
      servingSize: "100g",
      energy: "485 kcal",
      protein: "7g",
      carbohydrate: "61g",
      fat: "22g",
      ingredients:
        "Rice flour, urad dal, chilli, cumin and edible oil",
      rating: "4.7",
      reviews: "121 Reviews",
      description:
        "Traditional murukku with an extra touch of chilli for spice lovers.",
      description2:
        "Crispy and crunchy with aromatic cumin and savoury seasoning.",
      description3:
        "A perfect choice for customers who love spicy snacks.",
    },
    {
      id: 15,
      name: "Onion Pakoda",
      category: "Pakoda",
      image: snack15,
      weight: "250g",
      servingSize: "100g",
      energy: "460 kcal",
      protein: "7g",
      carbohydrate: "48g",
      fat: "25g",
      ingredients:
        "Gram flour, onion, chilli, curry leaves and spices",
      rating: "4.6",
      reviews: "84 Reviews",
      description:
        "Crispy onion pakoda made with gram flour, fresh onion and spices.",
      description2:
        "Crunchy outside with a delicious savoury onion flavour.",
      description3:
        "A classic evening snack that pairs perfectly with hot tea.",
    },
    {
      id: 16,
      name: "Masala Kadalai",
      category: "Nuts",
      image: snack16,
      weight: "250g",
      servingSize: "100g",
      energy: "550 kcal",
      protein: "20g",
      carbohydrate: "29g",
      fat: "41g",
      ingredients:
        "Peanuts, gram flour, chilli, salt and spices",
      rating: "4.7",
      reviews: "113 Reviews",
      description:
        "Crunchy masala kadalai prepared with peanuts and traditional spices.",
      description2:
        "A spicy and savoury snack with a satisfying crunchy bite.",
      description3:
        "Ideal for everyday snacking and sharing with family.",
    },
    {
      id: 17,
      name: "Cornflakes Mixture",
      category: "Mixture",
      image: snack17,
      weight: "250g",
      servingSize: "100g",
      energy: "480 kcal",
      protein: "7g",
      carbohydrate: "61g",
      fat: "22g",
      ingredients:
        "Cornflakes, peanuts, sev, spices and edible oil",
      rating: "4.6",
      reviews: "95 Reviews",
      description:
        "Light and crunchy cornflakes combined with peanuts and savoury spices.",
      description2:
        "A tasty mixture offering different textures in every bite.",
      description3:
        "Perfect for tea time, parties and casual snacking.",
    },
    {
  id: 18,
  name: "Madras Mixture",
  category: "Mixture",
  image: snack18,
  weight: "250g",
  servingSize: "100g",
  energy: "470 kcal",
  protein: "7.2g",
  carbohydrate: "58g",
  fat: "16g",
  ingredients: "Sev, boondi, peanuts, cornflakes, spices and edible oil",
  rating: "4.5",
  reviews: "35 Reviews",
  description: "Crispy Madras style mixture prepared with traditional ingredients.",
  description2: "A crunchy and savoury snack perfect for tea time.",
  description3: "Freshly prepared with a balanced blend of spices.",
},

{
  id: 19,
  name: "Mullu Murukku",
  category: "Murukku",
  image: snack2,
  weight: "250g",
  servingSize: "100g",
  energy: "465 kcal",
  protein: "6.8g",
  carbohydrate: "63g",
  fat: "14g",
  ingredients: "Rice flour, urad dal, sesame, spices and edible oil",
  rating: "4.5",
  reviews: "28 Reviews",
  description: "Crispy and crunchy traditional mullu murukku.",
  description2: "A delicious South Indian snack with a classic texture.",
  description3: "Perfect with tea or coffee.",
},

{
  id: 20,
  name: "Plain Murukku",
  category: "Murukku",
  image: handMurukku,
  weight: "250g",
  servingSize: "100g",
  energy: "460 kcal",
  protein: "6.5g",
  carbohydrate: "65g",
  fat: "13g",
  ingredients: "Rice flour, urad dal, sesame and edible oil",
  rating: "4.5",
  reviews: "32 Reviews",
  description: "Traditional crispy plain murukku.",
  description2: "Lightly seasoned and freshly prepared.",
  description3: "A classic snack for every occasion.",
},

{
  id: 21,
  name: "Mini pepper thattai",
  category: "Traditional",
  image: snack20,
  weight: "250g",
  servingSize: "100g",
  energy: "450 kcal",
  protein: "6.2g",
  carbohydrate: "62g",
  fat: "12g",
  ingredients: "Rice flour, urad dal, pepper, sesame and edible oil",
  rating: "4.5",
  reviews: "24 Reviews",
  description: "Crispy mini thattai with a mild pepper flavour.",
  description2: "A crunchy traditional snack with aromatic pepper.",
  description3: "Perfect for tea time and evening snacks.",
},
  ];

  // =====================================================
  // AUTOMATIC PRODUCT IMAGE
  // =====================================================

  const getProductImageSrc = (imageUrl) => {
  if (!imageUrl) return "";

  if (
    imageUrl.startsWith("http://") ||
    imageUrl.startsWith("https://")
  ) {
    return imageUrl;
  }

  if (imageUrl.startsWith("/")) {
    return `${API_URL}${imageUrl}`;
  }

  return `${API_URL}/${imageUrl}`;
};
 const getProductImage = (product, localProduct) => {
  // Existing local product image
  if (localProduct?.image) {
    return localProduct.image;
  }

  // Image uploaded from Admin
  if (product?.image_url) {
    return getProductImageSrc(product.image_url);
  }

  // No image
  return null;
};
const getAutomaticProductDetails = (category) => {
  const profiles = {
    Mixture: {
      energy: "470 kcal",
      protein: "7.2g",
      carbohydrate: "58g",
      fat: "16g",
      rating: "4.5",
      reviews: "35 Reviews",
    },

    Murukku: {
      energy: "460 kcal",
      protein: "6.8g",
      carbohydrate: "63g",
      fat: "13g",
      rating: "4.6",
      reviews: "42 Reviews",
    },

    Sev: {
      energy: "455 kcal",
      protein: "7.1g",
      carbohydrate: "60g",
      fat: "14g",
      rating: "4.5",
      reviews: "31 Reviews",
    },

    Pakoda: {
      energy: "460 kcal",
      protein: "7g",
      carbohydrate: "58g",
      fat: "15g",
      rating: "4.5",
      reviews: "31 Reviews",
    },

    Traditional: {
      energy: "450 kcal",
      protein: "6.5g",
      carbohydrate: "62g",
      fat: "12g",
      rating: "4.6",
      reviews: "28 Reviews",
    },

    Nuts: {
      energy: "560 kcal",
      protein: "17g",
      carbohydrate: "25g",
      fat: "18g",
      rating: "4.7",
      reviews: "45 Reviews",
    },
  };

  return profiles[category] || {
    energy: "450 kcal",
    protein: "6.5g",
    carbohydrate: "60g",
    fat: "12g",
    rating: "4.5",
    reviews: "30 Reviews",
  };
};

  // =====================================================
  // GET PRODUCTS FROM BACKEND
  // =====================================================

  const normalizeCategory = (localProduct, product) => {
    const localCategory = localProduct?.category || "";

    if (localCategory === "Sev" || localCategory === "Pakoda") {
      return localCategory;
    }

    if (localCategory && localCategory !== "Sev & Pakoda") {
      return localCategory;
    }

    const name = String(localProduct?.name || product?.name || "").toLowerCase();

    if (name.includes("pakoda")) {
      return "Pakoda";
    }

    if (name.includes("sev") || name.includes("omapodi")) {
      return "Sev";
    }

    return product?.category || "Traditional";
  };

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const backendProducts = await response.json();

        if (cancelled) return;

        const finalProducts = backendProducts.map((product) => {

          // FIX:
          // Backend Cornflakes Mixture has ID 18,
          // while local product details use ID 17.
          // So match by ID OR product name.
          const local = localProducts.find(
            (item) =>
              item.id === product.id ||
              item.name.toLowerCase() ===
                product.name.toLowerCase()
          );
          const autoDetails = getAutomaticProductDetails(
             local?.category || product.category || "Traditional"
          );

          return {
            ...product,

            category: normalizeCategory(local, product),

           image: getProductImage(product, local),

            weight: local?.weight || "250g",
            servingSize:
              local?.servingSize || "100g",
            energy: local?.energy || autoDetails.energy,
              protein: local?.protein || autoDetails.protein,
            carbohydrate:
              local?.carbohydrate || autoDetails.carbohydrate,
            fat: local?.fat || autoDetails.fat,

            ingredients:
              local?.ingredients ||
              "Traditional ingredients",

            rating:
               local?.rating || autoDetails.rating,

            reviews:
              local?.reviews || autoDetails.reviews,

            description:
              local?.description ||
              product.description ||
              "",
          };
        });

        setSnacks(finalProducts);
        setApiError("");

        // Keep cart quantities in sync when stock changes in Admin.
        setCart((currentCart) =>
          currentCart
            .map((item) => {
              const latestProduct = finalProducts.find(
                (product) => product.id === item.id
              );

              if (!latestProduct || Number(latestProduct.stock) <= 0) {
                return null;
              }

              return {
                ...item,
                stock: latestProduct.stock,
                status: latestProduct.status,
                quantity: Math.min(
                  item.quantity,
                  Number(latestProduct.stock)
                ),
              };
            })
            .filter((item) => item && item.quantity > 0)
        );
      } catch (error) {
        console.error("Product API Error:", error);

        if (!cancelled) {
          setApiError(
            "Unable to load products from backend. Please check the backend server."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    // Refresh products every 5 seconds so stock/status changes appear
    // automatically on the customer website without a manual refresh.
    const interval = setInterval(fetchProducts, 5000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  // =====================================================
  // ORDER TRACKING
  // =====================================================

  useEffect(() => {
    if (!trackedOrderId) {
      setTrackedOrder(null);
      return;
    }

    let cancelled = false;

    const fetchTrackedOrder = async () => {
      try {
        setTrackingLoading(true);

        const response = await fetch(
          `${API_URL}/orders/${trackedOrderId}/status`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "Unable to load order status"
          );
        }

        if (!cancelled) {
          // Remove tracking automatically after the order is delivered.
          if (data.status === "delivered") {
            setTrackedOrder(null);
            setTrackedOrderId("");
            setTrackingError("");
            localStorage.removeItem("sasti_order_id");
            return;
          }

          setTrackedOrder(data);
          setTrackingError("");
        }
      } catch (error) {
        console.error("Order Tracking Error:", error);

        if (!cancelled) {
          setTrackingError(
            error.message || "Unable to load order status."
          );
        }
      } finally {
        if (!cancelled) {
          setTrackingLoading(false);
        }
      }
    };

    fetchTrackedOrder();

    // Refresh order status every 10 seconds
    const interval = setInterval(fetchTrackedOrder, 10000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [trackedOrderId]);

  const saveTrackedOrder = (orderId) => {
    const id = String(orderId);
    setTrackedOrderId(id);
    localStorage.setItem("sasti_order_id", id);
  };

  const clearTrackedOrder = () => {
    setTrackedOrderId("");
    setTrackedOrder(null);
    setTrackingError("");
    localStorage.removeItem("sasti_order_id");
  };

  const orderStatusSteps = [
    { key: "pending", label: "Order Placed", icon: Circle },
    { key: "confirmed", label: "Confirmed", icon: CheckCircle },
    { key: "preparing", label: "Preparing", icon: ChefHat },
    { key: "out_for_delivery", label: "Out for Delivery", icon: Truck },
    { key: "delivered", label: "Delivered", icon: CheckCircle },
  ];

  const getTrackingStepIndex = (status) => {
    if (status === "cancelled") return -1;
    return orderStatusSteps.findIndex((step) => step.key === status);
  };

  // =====================================================
  // SEARCH + CATEGORY FILTER
  // =====================================================

  const categories = [
  { name: "Mixture", image: snack3 },
  { name: "Sev", image: snack6 },
  { name: "Murukku", image: handMurukku },
  { name: "Pakoda", image: snack15 },
  { name: "Nuts", image: snack8 },
  { name: "Traditional", image: snack4 },

  ...Array.from(
    new Set(
      snacks
        .map((product) => String(product.category || "").trim())
        .filter(Boolean)
    )
  )
    .filter(
      (category) =>
        ![
          "Mixture",
          "Sev",
          "Murukku",
          "Pakoda",
          "Nuts",
          "Traditional",
        ].includes(category)
    )
    .map((category) => {
      const product = snacks.find(
        (item) =>
          String(item.category || "").trim() === category
      );

      return {
        name: category,
        image: product?.image || snack4,
      };
    }),
];

  const filteredSnacks = snacks.filter((snack) => {
    if (!selectedCategory) return false;

    const matchesSearch = snack.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return snack.category === selectedCategory && matchesSearch;
  });

  // =====================================================
  // CART
  // =====================================================

  const getQuantity = (id) => {
    const item = cart.find(
      (item) => item.id === id
    );

    return item ? item.quantity : 0;
  };

  const addToCart = (product) => {
    const availableStock = Number(product.stock);

    if (!Number.isFinite(availableStock) || availableStock <= 0) {
      alert(`${product.name} is currently out of stock.`);
      return;
    }

    const existing = cart.find(
      (item) => item.id === product.id
    );

    if (existing) {
      if (existing.quantity >= availableStock) {
        alert(
          `Only ${availableStock} unit(s) of ${product.name} are available.`
        );
        return;
      }

      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                stock: product.stock,
                status: product.status,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity - 1,
              }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        )
    );
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) => {
        if (item.id !== id) {
          return item;
        }

        const availableStock = Number(item.stock);

        if (!Number.isFinite(availableStock) || availableStock <= 0) {
          alert(`${item.name} is currently out of stock.`);
          return item;
        }

        if (item.quantity >= availableStock) {
          alert(
            `Only ${availableStock} unit(s) of ${item.name} are available.`
          );
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + 1,
        };
      })
    );
  };

  const totalItems = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const totalAmount = cart.reduce(
    (total, item) =>
      total +
      Number(item.price) *
        item.quantity,
    0
  );

  // =====================================================
  // CUSTOMER LOGIN HANDLERS
  // =====================================================

  const handleCustomerLoginSuccess = (customerData) => {
    const customerInfo = {
      id: customerData?.id,
      name: customerData?.name || "Customer",
      phone: customerData?.mobile || customerData?.phone || "",
      mobile: customerData?.mobile || customerData?.phone || "",
      email: customerData?.email || "",
    };

    localStorage.setItem(
      "sasti_customer",
      JSON.stringify(customerInfo)
    );

    setLoggedInCustomer(customerInfo);

    setCustomer((previous) => ({
      ...previous,
      name: customerInfo.name,
      phone: customerInfo.phone,
    }));

    setShowCustomerLogin(false);
  };

  const handleCustomerLogout = () => {
    localStorage.removeItem("sasti_customer");
    setLoggedInCustomer(null);
    setCustomer({
      name: "",
      phone: "",
      address: "",
    });
  };

  // =====================================================
  // CHECKOUT
  // =====================================================

  const openCheckout = () => {
    if (cart.length === 0) {
      alert(
        "Please add products to cart first."
      );
      return;
    }

    setShowCheckout(true);

    setTimeout(() => {
      document
        .getElementById("checkout")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  const backToCart = () => {
    setShowCheckout(false);

    setTimeout(() => {
      document
        .getElementById("cart")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };
  const handleWhatsAppOrder = async () => {
    if (cart.length === 0) {
      alert("Please add products to cart first.");
      return;
    }

    if (!customer.name || !customer.phone || !customer.address) {
      alert("Please enter your name, phone number and delivery address.");
      return;
    }

    try {
      // Save the order in the backend first so it appears in Admin > Orders.
      const orderData = {
        customer_name: customer.name,
        mobile: customer.phone,
        address: customer.address,
        payment_method: "WhatsApp",
        payment_status: "pending",
        items: cart.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
      };

      const orderUrl = loggedInCustomer?.id
        ? `${API_URL}/orders?customer_id=${loggedInCustomer.id}`
        : `${API_URL}/orders`;

      const response = await fetch(orderUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to save the order.");
      }

      const orderItems = cart
        .map(
          (item) =>
            `${item.name} × ${item.quantity} - ₹${
              Number(item.price) * item.quantity
            }`
        )
        .join("\n");

      const message = `Hello, I would like to place an order from Sasti Snacks.

Order ID: ${data.order_id}

Customer Name: ${customer.name}
Phone: ${customer.phone}
Address: ${customer.address}

Order Details:
${orderItems}

Total Amount: ₹${totalAmount}

Please confirm my order.`;

      const whatsappUrl = `https://wa.me/917305912413?text=${encodeURIComponent(
        message
      )}`;

      saveTrackedOrder(data.order_id);
      window.open(whatsappUrl, "_blank");

      setCart([]);
      setShowCheckout(false);
      setCustomer({ name: "", phone: "", address: "" });

      alert(`Order placed successfully!\nOrder ID: ${data.order_id}`);
    } catch (error) {
      console.error("WhatsApp Order Error:", error);
      alert(error.message || "Unable to place the order. Please try again.");
    }
  };

  const handleCustomerChange = (e) => {
    const { name, value } =
      e.target;

    setCustomer({
      ...customer,
      [name]: value,
    });
  };

  // =====================================================
  // PLACE ORDER
  // =====================================================

  const handleRazorpayPayment = async () => {
    if (cart.length === 0) {
      alert("Please add products to cart first.");
      return;
    }

    // Final stock validation before payment. This protects against stock
    // changes made by Admin while the customer had the cart open.
    try {
      const stockResponse = await fetch(`${API_URL}/products`);

      if (stockResponse.ok) {
        const latestProducts = await stockResponse.json();

        for (const item of cart) {
          const latestProduct = latestProducts.find(
            (product) => product.id === item.id
          );

          if (
            !latestProduct ||
            Number(latestProduct.stock) < item.quantity
          ) {
            alert(
              `${item.name} does not have enough stock. Please update your cart.`
            );
            return;
          }
        }
      }
    } catch (stockError) {
      console.error("Final Stock Check Error:", stockError);
      alert("Unable to verify product stock. Please try again.");
      return;
    }

    if (!customer.name || !customer.phone || !customer.address) {
      alert("Please enter your name, phone number and delivery address.");
      return;
    }

    if (!RAZORPAY_KEY_ID) {
      alert("Razorpay Key ID is missing. Add VITE_RAZORPAY_KEY_ID to your .env file and restart Vite.");
      return;
    }

    try {
      const razorpayOrderResponse = await fetch(
        `${API_URL}/payments/create-order?amount=${totalAmount}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        }
      );

      const razorpayOrderData = await razorpayOrderResponse.json();
      if (!razorpayOrderResponse.ok) {
        throw new Error(razorpayOrderData.detail || "Unable to create Razorpay order");
      }

      if (!window.Razorpay) {
        await new Promise((resolve, reject) => {
          const existingScript = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
          if (existingScript) {
            existingScript.addEventListener("load", resolve);
            existingScript.addEventListener("error", reject);
            return;
          }
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.async = true;
          script.onload = resolve;
          script.onerror = reject;
          document.body.appendChild(script);
        });
      }

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: razorpayOrderData.amount,
        currency: "INR",
        name: "Sasti Snacks",
        description: "Sasti Snacks Order",
        order_id: razorpayOrderData.id,
        prefill: { name: customer.name, contact: customer.phone },
        notes: { address: customer.address },
        theme: { color: "#0d5aa7" },

        handler: async function (paymentResponse) {
          try {
            const verifyResponse = await fetch(`${API_URL}/payments/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
              }),
            });

            const verifyData = await verifyResponse.json();
            if (!verifyResponse.ok) {
              throw new Error(verifyData.detail || "Payment verification failed");
            }

            const orderData = {
              customer_name: customer.name,
              mobile: customer.phone,
              address: customer.address,
              payment_method: "Razorpay",
              payment_status: "success",
              items: cart.map((item) => ({
                product_id: item.id,
                quantity: item.quantity,
              })),
            };

            const orderUrl = loggedInCustomer?.id
              ? `${API_URL}/orders?customer_id=${loggedInCustomer.id}`
              : `${API_URL}/orders`;

            const response = await fetch(orderUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(orderData),
            });

            const data = await response.json();
            if (!response.ok) {
              throw new Error(data.detail || "Payment succeeded but order could not be saved");
            }

            saveTrackedOrder(data.order_id);

            alert(`Payment successful!\nOrder placed successfully!\nOrder ID: ${data.order_id}`);

            setCart([]);
            setShowCheckout(false);
            setCustomer({ name: "", phone: "", address: "" });
          } catch (error) {
            console.error("Payment Verification / Order Error:", error);
            alert(error.message || "Payment was completed, but order confirmation failed. Please contact Sasti Snacks.");
          }
        },

        modal: {
          ondismiss: function () {
            console.log("Razorpay checkout closed.");
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", function (response) {
        console.error("Razorpay Payment Failed:", response.error);
        alert(response.error?.description || "Payment failed. Please try again.");
      });
      razorpay.open();
    } catch (error) {
      console.error("Razorpay Order Error:", error);
      alert(error.message || "Unable to start payment. Please make sure the backend server is running.");
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">

        <div className="brand">

          <img
            src={logo}
            alt="Sasti Snacks Logo"
          />

          <div>
            <h2>Sasti Snacks</h2>
            <small>
              Since 2009
            </small>
          </div>

        </div>

        <button
          className="menu-btn"
          onClick={() =>
            setMenuOpen(
              !menuOpen
            )
          }
        >
          <Menu size={24} />
        </button>

        <nav
          className={
            menuOpen
              ? "nav-links active"
              : "nav-links"
          }
        >

          <a
            href="#home"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Home
          </a>

          <a
            href="#about"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            About
          </a>

          <a
            href="#products"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Products
          </a>

          <a
            href="#features"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Features
          </a>

          <a
            href="#contact"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Contact
          </a>

          {loggedInCustomer ? (
            <button
              type="button"
              className="cart-nav"
              onClick={handleCustomerLogout}
              style={{
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
              title="Click to logout"
            >
              <User size={17} /> {loggedInCustomer.name || "Customer"} · Logout
            </button>
          ) : (
            <button
              type="button"
              className="cart-nav"
              onClick={() => {
                setShowCustomerLogin(true);
                setMenuOpen(false);
              }}
              style={{
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              <User size={17} /> Customer Login
            </button>
          )}

          {loggedInCustomer && (
            <a
              href="#my-orders"
              className="cart-nav"
              onClick={() => setMenuOpen(false)}
            >
              <Package size={17} /> My Orders
            </a>
          )}

          <a
            href="#cart"
            className="cart-nav"
          >
            <ShoppingCart size={17} /> Cart ({totalItems})
          </a>

        </nav>

      </header>

      {/* ================= HERO ================= */}

      <section
          className="hero"
          id="home"
         >

        <div className="hero-content">

          <h1>
            Taste the Tradition.
            <span>
              Feel the Crunch.
            </span>
          </h1>

          <div className="hero-buttons">

            <a
              href="#products"
              className="primary-btn"
            >
              Explore Products →
            </a>


          </div>

        
        </div>

       

      </section>

      {/* ================= ABOUT ================= */}

      <section
        className="about section"
        id="about"
      >

        <div className="about-image">

          <img src="/src/assets/snacks.jpeg" alt="Sasti Snacks" />

        </div>

        <div className="about-content">

          <span className="section-label">
            ABOUT SASTI SNACKS
          </span>

          <h2>
            <span>
              {" "}Flavours Since 2009
            </span>
          </h2>

          <p>
            Sasti Snacks is a traditional snack
            manufacturing business started in 2009.
            We offer a wide range of crispy and
            flavourful snacks.
          </p>

          <p>
            Our focus is on delivering fresh and
            delicious snacks with great taste and quality.
          </p>

          <div className="about-points">

            <div>
              ✓ 100% Fresh
            </div>

            <div>
              ✓ Chemical Free
            </div>

            <div>
              ✓ Wide Variety
            </div>

            <div>
              ✓ Quality Focused
            </div>

            <div>
              ✓ 1 Lakh+ Customers
            </div>

            <div>
              ✓ Chennai Delivery
            </div>

          </div>

        </div>

      </section>

      {/* ================= PRODUCTS ================= */}

      <section
        className="products section"
        id="products"
      >

        <div className="section-heading">

          <span className="section-label">
            OUR PRODUCTS
          </span>

          <h2>
            Explore Our Snacks 
          </h2>

          <p>
            Delicious traditional spicy snacks made
            for every snack lover.
          </p>

        </div>

        

        {!selectedCategory ? (
          <>
            <h3
              style={{
                textAlign: "left",
                maxWidth: "1200px",
                margin: "35px auto 20px",
                padding: "0 20px",
                fontSize: "28px",
              }}
            >
              Order our best snacks
            </h3>

            <div
              style={{
                maxWidth: "1200px",
                margin: "0 auto",
                padding: "0 20px 30px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                gap: "28px",
              }}
            >
              {categories.map((category) => (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category.name);
                    setSearchTerm("");
                  }}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "center",
                    padding: "8px",
                    fontFamily: "inherit",
                  }}
                >
                  <div
                    style={{
                      width: "140px",
                      height: "140px",
                      margin: "0 auto 12px",
                      borderRadius: "50%",
                      overflow: "hidden",
                      background: "#fff",
                      boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
                    }}
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                  <strong
                    style={{
                      fontSize: "18px",
                      color: "#222",
                    }}
                  >
                    {category.name}
                  </strong>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div
              style={{
                maxWidth: "1200px",
                margin: "30px auto 10px",
                padding: "0 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("");
                  setSearchTerm("");
                }}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#0f6f0d",
                  fontSize: "16px",
                  fontWeight: "700",
                  cursor: "pointer",
                  padding: "8px 0",
                }}
              >
                ← Back to Categories
              </button>

              <h3
                style={{
                  margin: 0,
                  fontSize: "28px",
                  color: "#168d16",
                  textAlign: "center",
                }}
              >
                {selectedCategory} Snacks
              </h3>

              <input
                type="text"
                placeholder="Search snacks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: "10px 13px",
                  width: "280px",
                  borderRadius: "10px",
                  border: "1px solid #ccc",
                  fontSize: "16px",
                }}
              />
            </div>
          </>
        )}

        {selectedCategory && apiError && (
          <div
            style={{
              textAlign:
                "center",
              padding: "20px",
              color: "red",
            }}
          >
            {apiError}
          </div>
        )}

        {selectedCategory && (loading ? (

          <div
            style={{
              textAlign:
                "center",
              padding: "40px",
            }}
          >
            <h3>
              Loading products...
            </h3>
          </div>

        ) : filteredSnacks.length === 0 ? (

          <div
            style={{
              textAlign:
                "center",
              padding: "40px",
            }}
          >

            <h3>
              No snacks found
            </h3>

            <p>
              Try another search or category.
            </p>

          </div>

        ) : (

          <div className="snack-grid">

            {filteredSnacks.map(
              (snack) => {

                const quantity =
                  getQuantity(
                    snack.id
                  );

                return (
                  <div
                    className="snack-card"
                    key={snack.id}
                  >

                    <div className="snack-image">

                      <img
                        src={snack.image}
                        alt={snack.name}
                        loading="lazy"
                      />

                    </div>

                    <div className="snack-info">

                      <div className="product-rating">

                        <Star size={16} fill="currentColor" /> {snack.rating}

                        <span>
                          ({snack.reviews})
                        </span>

                      </div>

                      <h3>
                        {snack.name}
                      </h3>

                      <p className="product-weight">

                        Net Weight:

                        <strong>
                          {" "}
                          {snack.weight}
                        </strong>

                      </p>

                      <div className="price-row">

                        <strong>
                          ₹{snack.price}
                        </strong>

                        <span>
                          / {snack.weight}
                        </span>

                      </div>

                      {Number(snack.stock) <= 0 ? (

                        <button
                          className="add-cart-btn"
                          disabled
                          style={{
                            backgroundColor: "#999",
                            cursor: "not-allowed",
                            opacity: 0.7,
                          }}
                        >
                          <XCircle size={17} /> Out of Stock
                        </button>

                      ) : quantity === 0 ? (

                        <button
                          className="add-cart-btn"
                          onClick={() =>
                            addToCart(snack)
                          }
                        >
                          <ShoppingCart size={17} /> Add to Cart
                        </button>

                      ) : (

                        <div className="quantity-box">

                          <button
                            onClick={() =>
                              decreaseQuantity(snack.id)
                            }
                          >
                            −
                          </button>

                          <strong>
                            {quantity}
                          </strong>

                          <button
                            onClick={() =>
                              increaseQuantity(snack.id)
                            }
                            disabled={
                              quantity >= Number(snack.stock)
                            }
                            style={{
                              cursor:
                                quantity >= Number(snack.stock)
                                  ? "not-allowed"
                                  : "pointer",
                              opacity:
                                quantity >= Number(snack.stock)
                                  ? 0.5
                                  : 1,
                            }}
                          >
                            +
                          </button>

                        </div>

                      )}

                      {quantity > 0 && (

                        <div className="product-total">

                          <span>
                            Total:
                          </span>

                          <strong>
                            ₹
                            {Number(
                              snack.price
                            ) *
                              quantity}
                          </strong>

                        </div>

                      )}

                      <button
                        className="details-btn"
                        onClick={() =>
                          setSelectedProduct(
                            snack
                          )
                        }
                      >
                        View Details
                      </button>

                    </div>

                  </div>
                );
              }
            )}

          </div>

        ))}

      </section>

      {/* ================= FEATURES ================= */}

      <section
        className="features section"
        id="features"
      >

        <div className="section-heading">

          <span className="section-label">
            WHY CHOOSE US
          </span>

          <h2>
            Our Special Features
          </h2>

          <p>
            Quality, taste and freshness in every packet.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div><Utensils size={30} /></div>
            <h3>
              Wide Variety
            </h3>
            <p>
              Different varieties of traditional spicy snacks.
            </p>
          </div>

          <div className="feature-card">
            <div><Leaf size={30} /></div>
            <h3>
              100% Fresh
            </h3>
            <p>
              Freshly prepared snacks with great taste.
            </p>
          </div>

          <div className="feature-card">
            <div><Ban size={30} /></div>
            <h3>
              Chemical Free
            </h3>
            <p>
              Quality-focused snack preparation.
            </p>
          </div>

          <div className="feature-card">
            <div><Users size={30} /></div>
            <h3>
              1 Lakh+ Customers
            </h3>
            <p>
              Trusted by more than one lakh customers.
            </p>
          </div>

          <div className="feature-card">
            <div><Package size={30} /></div>
            <h3>
              Quality Packaging
            </h3>
            <p>
              Carefully packed to maintain freshness.
            </p>
          </div>

          <div className="feature-card">
            <div><Truck size={30} /></div>
            <h3>
              Chennai Delivery
            </h3>
            <p>
              Delivery available across Chennai.
            </p>
          </div>

        </div>

      </section>


      {/* ================= CART ================= */}

      <section
        className="cart-section section"
        id="cart"
      >

        <div className="section-heading">

          <span className="section-label">
            YOUR CART
          </span>

          <h2>
            Shopping Cart
          </h2>

          <p>
            Review your selected snacks before ordering.
          </p>

        </div>

        <div className="cart-box">

          {cart.length === 0 ? (

            <div className="empty-cart">

              <div>
                <ShoppingCart size={40} />
              </div>

              <h3>
                Your cart is empty
              </h3>

              <p>
                Add your favourite snacks from
                the products section.
              </p>

              <a
                href="#products"
                className="primary-btn"
              >
                Browse Snacks
              </a>

            </div>

          ) : (

            <>

              <div className="cart-items">

                {cart.map(
                  (item) => (

                    <div
                      className="cart-item"
                      key={item.id}
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="cart-item-info">

                        <h3>
                          {item.name}
                        </h3>

                        <p>
                          {item.weight} × ₹
                          {item.price}
                        </p>

                        <div className="cart-quantity">

                          <button
                            onClick={() =>
                              decreaseQuantity(
                                item.id
                              )
                            }
                          >
                            −
                          </button>

                          <strong>
                            {item.quantity}
                          </strong>

                          <button
                            onClick={() =>
                              increaseQuantity(
                                item.id
                              )
                            }
                          >
                            +
                          </button>

                        </div>

                      </div>

                      <strong className="cart-item-total">

                        ₹
                        {Number(
                          item.price
                        ) *
                          item.quantity}

                      </strong>

                    </div>

                  )
                )}

              </div>

              <div className="cart-summary">

                <div>
                  <span>
                    Total Items
                  </span>

                  <strong>
                    {totalItems}
                  </strong>
                </div>

                <div>
                  <span>
                    Total Amount
                  </span>

                  <strong>
                    ₹{totalAmount}
                  </strong>
                </div>

              </div>

              <button
                className="checkout-btn"
                onClick={openCheckout}
              >
                <ShoppingCart size={18} /> Proceed to Checkout
              </button>

            </>

          )}

        </div>

      </section>

      {/* ================= CHECKOUT ================= */}

      {showCheckout && (

        <section
          className="checkout-section section"
          id="checkout"
        >

          <div className="checkout-container">

            <div className="checkout-heading">

              <span className="section-label">
                CHECKOUT
              </span>

              <h2>
                Complete Your Order
              </h2>

              <p>
                Enter your details to place your snack order.
              </p>

            </div>

            <div className="customer-details">

              <h2>
                Delivery Details
              </h2>

              <div className="form-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={customer.name}
                  onChange={
                    handleCustomerChange
                  }
                  placeholder="Enter your full name"
                />

              </div>

              <div className="form-group">

                <label>
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={customer.phone}
                  onChange={
                    handleCustomerChange
                  }
                  placeholder="Enter your phone number"
                />

              </div>

              <div className="form-group">

                <label>
                  Delivery Address
                </label>

                <textarea
                  name="address"
                  value={
                    customer.address
                  }
                  onChange={
                    handleCustomerChange
                  }
                  placeholder="Enter your complete delivery address"
                  rows="5"
                />

              </div>

            </div>

            <div className="checkout-summary">

              <h2>
                Order Summary
              </h2>

              {cart.map(
                (item) => (

                  <div
                    className="checkout-item"
                    key={item.id}
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="checkout-item-image"
                    />

                    <div className="checkout-item-details">

                      <h3>
                        {item.name}
                      </h3>

                      <p>
                        {item.quantity} × ₹
                        {item.price}
                      </p>

                    </div>

                    <strong className="checkout-item-total">

                      ₹
                      {Number(
                        item.price
                      ) *
                        item.quantity}

                    </strong>

                  </div>

                )
              )}

              <div className="checkout-total">

                <span>
                  Total Amount
                </span>

                <strong>
                  ₹{totalAmount}
                </strong>

              </div>

            </div>

            <button
                className="whatsapp-order-btn"
                onClick={handleWhatsAppOrder}
            >
                <MessageCircle size={25} /> Order via WhatsApp
           </button>

            <button
              className="back-cart-btn"
              onClick={backToCart}
            >
              ← Back to Cart
            </button>

          </div>

        </section>

      )}

      {/* ================= ORDER TRACKING ================= */}

      {trackedOrderId && (
        <section className="tracking-section section" id="order-tracking">
          <div className="section-heading">
            <span className="section-label">ORDER TRACKING</span>
            <h2>Track Your Order</h2>
            <p>
              Order #{trackedOrderId} — status updates automatically every 10 seconds.
            </p>
          </div>

          <div
            className="tracking-box"
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              padding: "30px",
              borderRadius: "18px",
              background: "#fff",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            }}
          >
            {trackingLoading && !trackedOrder && (
              <div style={{ textAlign: "center", padding: "20px" }}>
                <h3>Loading order status...</h3>
              </div>
            )}

            {trackingError && (
              <div
                style={{
                  textAlign: "center",
                  padding: "15px",
                  color: "#b42318",
                  background: "#fff1f0",
                  borderRadius: "10px",
                  marginBottom: "20px",
                }}
              >
                {trackingError}
              </div>
            )}

            {trackedOrder && (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "15px",
                    flexWrap: "wrap",
                    marginBottom: "30px",
                  }}
                >
                  <div>
                    <strong>Order #{trackedOrder.order_id}</strong>
                    <p style={{ margin: "6px 0 0" }}>
                      Total: ₹{trackedOrder.total_amount}
                    </p>
                  </div>

                  <div>
                    <strong>
                      Payment: {""}
                      {trackedOrder.payment_status === "success"
                        ? "Successful"
                        : trackedOrder.payment_status === "failed"
                        ? "Failed"
                        : "Pending"}
                    </strong>
                  </div>
                </div>

                {trackedOrder.status === "cancelled" ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "25px",
                      borderRadius: "12px",
                      background: "#fff1f0",
                    }}
                  >
                    <h3><XCircle size={20} /> Order Cancelled</h3>
                    <p>This order has been cancelled.</p>
                  </div>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                      gap: "15px",
                    }}
                  >
                    {orderStatusSteps.map((step, index) => {
                      const currentIndex = getTrackingStepIndex(
                        trackedOrder.status
                      );
                      const completed =
                        currentIndex >= index;
                      const current =
                        trackedOrder.status === step.key;

                      return (
                        <div
                          key={step.key}
                          style={{
                            textAlign: "center",
                            padding: "18px 10px",
                            borderRadius: "12px",
                            border: current
                              ? "2px solid #0d5aa7"
                              : "1px solid #e2e2e2",
                            opacity: completed ? 1 : 0.45,
                            background: current ? "#f0f7ff" : "#fff",
                          }}
                        >
                          <div style={{ fontSize: "28px" }}>
                            {(() => { const Icon = step.icon; return <Icon size={28} />; })()}
                          </div>
                          <strong>{step.label}</strong>
                          {current && (
                            <div
                              style={{
                                marginTop: "6px",
                                fontSize: "12px",
                                fontWeight: "700",
                              }}
                            >
                              CURRENT STATUS
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div
                  style={{
                    marginTop: "25px",
                    textAlign: "center",
                    fontSize: "13px",
                    opacity: 0.7,
                  }}
                >
                  {trackingLoading
                    ? "Updating status..."
                    : "Last status check completed. Updates happen automatically."}
                </div>
              </>
            )}

            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <button
                type="button"
                onClick={clearTrackedOrder}
                style={{
                  padding: "10px 18px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  background: "white",
                  cursor: "pointer",
                }}
              >
                Clear Tracking
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ================= MY ORDERS ================= */}

      {loggedInCustomer && (
        <section
          className="my-orders-wrapper"
          id="my-orders"
        >
          <MyOrders />
        </section>
      )}

      {/* ================= CONTACT ================= */}

      <section
        className="contact section"
        id="contact"
      >

        <div className="section-heading">

          <span className="section-label">
            CONTACT US
          </span>

          <h2>
            Let's Talk About Snacks
          </h2>

          <p>
            Have an enquiry? Get in touch with Sasti Snacks.
          </p>

        </div>

        <div className="contact-grid">

          <a
            href="tel:+917305912413"
            className="contact-card"
          >
            <span><Phone size={24} /></span>
            <h3>
              Call Us
            </h3>
            <p>
              +91 73059 12413
            </p>
          </a>

          <a
            href="https://wa.me/917305912413"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span><MessageCircle size={24} /></span>
            <h3>
              WhatsApp
            </h3>
            <p>
              +91 73059 12413
            </p>
          </a>

          <a
            href="mailto:sastisnacks@gmail.com"
            className="contact-card"
          >
            <span><Mail size={24} /></span>
            <h3>
              Email
            </h3>
            <p>
              sastisnacks@gmail.com
            </p>
          </a>

          <div className="contact-card">

            <span><MapPin size={24} /></span>

            <h3>
              Office
            </h3>

            <p>
              Pudhur Office
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Pudhur"
              target="_blank"
              rel="noreferrer"
              className="map-btn"
            >
              Open Google Maps →
            </a>

          </div>

        </div>


      </section>

      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-content">

          <div className="footer-brand">

            <img
              src={logo}
              alt="Sasti Snacks"
            />

            <h2>
              Sasti Snacks
            </h2>

            <p>
              Traditional snacks since 2009.
            </p>

          </div>

          <div className="footer-links">

            <h3>
              Quick Links
            </h3>

            <a href="#home">
              Home
            </a>

            <a href="#about">
              About
            </a>

            <a href="#products">
              Products
            </a>

            <a href="#cart">
              Cart
            </a>

            <a href="#contact">
              Contact
            </a>

          </div>

          <div className="footer-contact">

            <h3>
              Contact
            </h3>

            <p>
              <Phone size={17} /> +91 73059 12413
            </p>

            <p>
              <MessageCircle size={17} /> WhatsApp Available
            </p>

            <p>
              <MapPin size={17} /> Pudhur Office
            </p>

            <p>
              <Truck size={17} /> Chennai Delivery
            </p>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 Sasti Snacks. All Rights Reserved.
          </p>

          <p>
            100% Fresh • Chemical Free
          </p>

        </div>

      </footer>

      {/* ================= CUSTOMER LOGIN ================= */}

      {showCustomerLogin && (
        <CustomerLogin
          onLoginSuccess={handleCustomerLoginSuccess}
          onClose={() => setShowCustomerLogin(false)}
        />
      )}

      {/* ================= PRODUCT DETAILS MODAL ================= */}

      {selectedProduct && (

        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedProduct(null)
          }
        >

          <div
            className="product-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="close-modal"
              onClick={() =>
                setSelectedProduct(null)
              }
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-content">

              <div className="product-rating">

                <Star size={16} fill="currentColor" /> {selectedProduct.rating}

                <span>
                  ({selectedProduct.reviews})
                </span>

              </div>

              <h2>
                {selectedProduct.name}
              </h2>

              <p className="modal-price">
                ₹{selectedProduct.price}
              </p>

              <div className="detail-block">

                <p>
                  {selectedProduct.description}
                </p>

                <p>
                  {selectedProduct.description2}
                </p>

                <p>
                  {selectedProduct.description3}
                </p>

              </div>

              <div className="detail-block">

                <h3>
                  <Scale size={20} /> Net Weight
                </h3>

                <p>
                  {selectedProduct.weight}
                </p>

              </div>

              <div className="detail-block">

                <h3>
                  <Salad size={20} /> Nutrition Information
                </h3>

                <p className="nutrition-note">
                  Approximate values per 100g
                </p>

                <div className="nutrition-grid">

                  <div>
                    <span>
                      Serving Size
                    </span>

                    <strong>
                      {
                        selectedProduct.servingSize
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Energy
                    </span>

                    <strong>
                      {
                        selectedProduct.energy
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Protein
                    </span>

                    <strong>
                      {
                        selectedProduct.protein
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Carbohydrate
                    </span>

                    <strong>
                      {
                        selectedProduct.carbohydrate
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Fat
                    </span>

                    <strong>
                      {
                        selectedProduct.fat
                      }
                    </strong>
                  </div>

                </div>

              </div>

              <div className="detail-block">

                <h3>
                  <Utensils size={20} /> Ingredients
                </h3>

                <p>
                  {
                    selectedProduct.ingredients
                  }
                </p>

              </div>

              <div className="detail-block">

                <h3>
                  <Star size={20} fill="currentColor" /> Customer Reviews
                </h3>

                <p>
                  {selectedProduct.rating} / 5
                  <br />
                  Based on{" "}
                  {
                    selectedProduct.reviews
                  }
                </p>

              </div>

              {Number(selectedProduct.stock) <= 0 ? (
                <button
                  className="add-cart-btn"
                  disabled
                  style={{
                    backgroundColor: "#999",
                    cursor: "not-allowed",
                    opacity: 0.7,
                  }}
                >
                  <XCircle size={17} /> Out of Stock
                </button>
              ) : (
                <button
                  className="add-cart-btn"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                >
                  <ShoppingCart size={17} /> Add to Cart
                </button>
              )}

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
export default App;