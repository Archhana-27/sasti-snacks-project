from sqlalchemy import Column, Integer, String, Float, ForeignKey
from database import Base


# =====================================================
# PRODUCT
# =====================================================

class Product(Base):
    __tablename__ = "products"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(100),
        nullable=False
    )

    description = Column(
        String(255)
    )

    price = Column(
        Float,
        nullable=False
    )

    category = Column(
        String(100)
    )

    image_url = Column(
        String(255)
    )

    # ================= STOCK =================

    stock = Column(
        Integer,
        nullable=False,
        default=0
    )

    # ================= STATUS =================

    status = Column(
        String(20),
        nullable=False,
        default="active"
    )


# =====================================================
# CUSTOMER
# =====================================================

class Customer(Base):
    __tablename__ = "customers"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(100),
        nullable=False
    )

    mobile = Column(
        String(10),
        unique=True,
        nullable=False,
        index=True
    )

    email = Column(
        String(150),
        unique=True,
        nullable=True
    )

    password_hash = Column(
        String(255),
        nullable=False
    )


# =====================================================
# ORDER
# =====================================================

class Order(Base):
    __tablename__ = "orders"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    # ================= CUSTOMER LINK =================
    # Links order to logged-in customer

    customer_id = Column(
        Integer,
        ForeignKey("customers.id"),
        nullable=True,
        index=True
    )

    customer_name = Column(
        String(100),
        nullable=False
    )

    mobile = Column(
        String(20),
        nullable=False
    )

    address = Column(
        String(255),
        nullable=False
    )

    payment_method = Column(
        String(50),
        nullable=False
    )

    total_amount = Column(
        Float,
        nullable=False
    )

    # ================= ORDER STATUS =================
    # pending → confirmed → preparing
    # → out_for_delivery → delivered
    # cancelled

    status = Column(
        String(30),
        nullable=False,
        default="pending"
    )

    # ================= PAYMENT STATUS =================
    # pending → success / failed

    payment_status = Column(
        String(30),
        nullable=False,
        default="pending"
    )


# =====================================================
# ORDER ITEM
# =====================================================

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    order_id = Column(
        Integer,
        ForeignKey("orders.id"),
        nullable=False
    )

    product_id = Column(
        Integer,
        ForeignKey("products.id"),
        nullable=False
    )

    quantity = Column(
        Integer,
        nullable=False
    )

    price = Column(
        Float,
        nullable=False
    )