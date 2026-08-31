from pydantic import BaseModel
from typing import List


# ================= PRODUCT =================

class ProductCreate(BaseModel):
    name: str
    description: str | None = None
    price: float
    category: str | None = None
    image_url: str | None = None

    # STOCK QUANTITY
    stock: int = 0

    # ACTIVE / INACTIVE
    status: str = "active"


class ProductResponse(ProductCreate):
    id: int

    class Config:
        from_attributes = True


# ================= ORDER ITEM =================

class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int


# ================= ORDER CREATE =================

class OrderCreate(BaseModel):
    customer_name: str
    mobile: str
    address: str
    payment_method: str
    payment_status: str = "success"
    items: List[OrderItemCreate]


# ================= ORDER STATUS UPDATE =================

class OrderStatusUpdate(BaseModel):
    status: str


# ================= ORDER RESPONSE =================

class OrderResponse(BaseModel):
    order_id: int
    customer_name: str
    mobile: str
    address: str
    payment_method: str
    payment_status: str
    status: str
    total_amount: float
    items: list

    class Config:
        from_attributes = True

# ================= CUSTOMER =================

class CustomerRegister(BaseModel):
    name: str
    mobile: str
    email: str | None = None
    password: str


class CustomerLogin(BaseModel):
    mobile: str
    password: str


class CustomerResponse(BaseModel):
    id: int
    name: str
    mobile: str
    email: str | None = None

    class Config:
        from_attributes = True

# ================= ADMIN LOGIN =================

class AdminLogin(BaseModel):
    username: str
    password: str        