from fastapi import (

    FastAPI,
    Depends,
    HTTPException,
    Security,
    UploadFile,
    File,
)
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.security import APIKeyHeader
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session
from sqlalchemy import text

from dotenv import load_dotenv

import os
import secrets
from pathlib import Path

import bcrypt

from database import engine, SessionLocal, Base
from models import Product, Order, OrderItem, Customer

from schemas import (
    ProductCreate,
    ProductResponse,
    OrderCreate,
    OrderStatusUpdate,
    CustomerRegister,
    CustomerLogin,
    CustomerResponse,
    AdminLogin,
)


# =====================================================
# LOAD ENVIRONMENT VARIABLES
# =====================================================

load_dotenv()


# =====================================================
# APP
# =====================================================

app = FastAPI(
    title="Sasti Snacks Backend",
    version="1.0.0",
)


# =====================================================
# UPLOAD DIRECTORY
# =====================================================

UPLOAD_DIR = Path("uploads/products")

UPLOAD_DIR.mkdir(
    parents=True,
    exist_ok=True,
)


# =====================================================
# CORS
# =====================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================================
# STATIC IMAGE FOLDER
# =====================================================

@app.get("/uploads/{file_path:path}")
async def serve_uploaded_file(file_path: str):
    file_path_obj = Path("uploads") / file_path

    if not file_path_obj.exists() or not file_path_obj.is_file():
        raise HTTPException(status_code=404, detail="File not found")

    return FileResponse(
        file_path_obj,
        headers={"Cache-Control": "no-store"}
    )


# =====================================================
# DATABASE
# =====================================================

Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# =====================================================
# ADMIN SECURITY
# =====================================================

ADMIN_USERNAME = os.getenv(
    "ADMIN_USERNAME",
    "admin",
)

ADMIN_PASSWORD = os.getenv(
    "ADMIN_PASSWORD",
    "admin123",
)

ADMIN_SECRET_TOKEN = os.getenv(
    "ADMIN_SECRET_TOKEN",
)


admin_token_header = APIKeyHeader(
    name="Authorization",
    auto_error=False,
)


if not ADMIN_SECRET_TOKEN:

    ADMIN_SECRET_TOKEN = secrets.token_urlsafe(32)

    print(
        "WARNING: ADMIN_SECRET_TOKEN is not configured."
    )


# =====================================================
# ADMIN TOKEN VERIFICATION
# =====================================================

def verify_admin_token(
    authorization: str | None = Security(
        admin_token_header
    ),
):

    if not authorization:

        raise HTTPException(
            status_code=401,
            detail="Admin authentication required",
        )

    if not authorization.startswith("Bearer "):

        raise HTTPException(
            status_code=401,
            detail="Invalid authorization format",
        )

    token = authorization.replace(
        "Bearer ",
        "",
        1,
    ).strip()

    if token != ADMIN_SECRET_TOKEN:

        raise HTTPException(
            status_code=401,
            detail="Invalid admin token",
        )

    return True


# =====================================================
# UPDATE DATABASE TABLES
# =====================================================

def update_database_tables():

    db = SessionLocal()

    try:

        # =================================================
        # ORDERS TABLE
        # =================================================

        result = db.execute(
            text("SHOW COLUMNS FROM orders")
        )

        order_columns = {
            row[0]
            for row in result.fetchall()
        }

        if "status" not in order_columns:

            db.execute(
                text(
                    """
                    ALTER TABLE orders
                    ADD COLUMN status
                    VARCHAR(30)
                    NOT NULL
                    DEFAULT 'pending'
                    """
                )
            )

        if "payment_status" not in order_columns:

            db.execute(
                text(
                    """
                    ALTER TABLE orders
                    ADD COLUMN payment_status
                    VARCHAR(30)
                    NOT NULL
                    DEFAULT 'pending'
                    """
                )
            )

        if "customer_id" not in order_columns:

            db.execute(
                text(
                    """
                    ALTER TABLE orders
                    ADD COLUMN customer_id
                    INT NULL
                    """
                )
            )

        # =================================================
        # PRODUCTS TABLE
        # =================================================

        result = db.execute(
            text("SHOW COLUMNS FROM products")
        )

        product_columns = {
            row[0]
            for row in result.fetchall()
        }

        if "stock" not in product_columns:

            db.execute(
                text(
                    """
                    ALTER TABLE products
                    ADD COLUMN stock
                    INT NOT NULL
                    DEFAULT 0
                    """
                )
            )

        db.commit()

        print(
            "Database table check completed successfully."
        )

    except Exception as error:

        db.rollback()

        print(
            "Database table update error:",
            error,
        )

    finally:

        db.close()


update_database_tables()


# =====================================================
# FIXED PRODUCT IDS
# =====================================================

FIXED_PRODUCT_IDS = {

    "Kara Sev": 1,
    "Murukku": 2,
    "Mixture": 3,
    "Thattai": 4,
    "Ribbon Pakoda": 5,
    "Omapodi": 6,
    "Kara Boondi": 7,
    "Masala Peanuts": 8,
    "Pepper Sev": 9,
    "Garlic Mixture": 10,
    "Seedai": 11,
    "Pepper Cashews": 12,
    "Nippattu": 13,
    "Chilli Murukku": 14,
    "Onion Pakoda": 15,
    "Masala Kadalai": 16,
    "Cornflakes Mixture": 17,

}


# =====================================================
# SEED PRODUCT DATA
# =====================================================

SEED_PRODUCTS = [

    {
        "id": 1,
        "name": "Kara Sev",
        "price": 60,
        "category": "Sev & Pakoda",
        "description":
            "Crispy and spicy kara sev made with quality gram flour and traditional spices.",
    },

    {
        "id": 2,
        "name": "Murukku",
        "price": 45,
        "category": "Murukku",
        "description":
            "Traditional crunchy murukku prepared using rice flour and urad dal.",
    },

    {
        "id": 3,
        "name": "Mixture",
        "price": 50,
        "category": "Mixture",
        "description":
            "A crunchy combination of sev, boondi, peanuts and traditional spices.",
    },

    {
        "id": 4,
        "name": "Thattai",
        "price": 55,
        "category": "Traditional",
        "description":
            "Crispy traditional thattai made with rice flour and aromatic spices.",
    },

    {
        "id": 5,
        "name": "Ribbon Pakoda",
        "price": 50,
        "category": "Sev & Pakoda",
        "description":
            "Thin and crispy ribbon-shaped pakoda prepared with gram flour.",
    },

    {
        "id": 6,
        "name": "Omapodi",
        "price": 45,
        "category": "Sev & Pakoda",
        "description":
            "Fine and crispy omapodi prepared with gram flour and aromatic ajwain.",
    },

    {
        "id": 7,
        "name": "Kara Boondi",
        "price": 50,
        "category": "Mixture",
        "description":
            "Crunchy kara boondi prepared with gram flour and traditional spices.",
    },

    {
        "id": 8,
        "name": "Masala Peanuts",
        "price": 60,
        "category": "Nuts",
        "description":
            "Crunchy peanuts coated with a delicious blend of gram flour and spices.",
    },

    {
        "id": 9,
        "name": "Pepper Sev",
        "price": 55,
        "category": "Sev & Pakoda",
        "description":
            "Crispy sev enhanced with the bold flavour of freshly ground pepper.",
    },

    {
        "id": 10,
        "name": "Garlic Mixture",
        "price": 65,
        "category": "Mixture",
        "description":
            "Crunchy mixture blended with the rich and aromatic flavour of garlic.",
    },

    {
        "id": 11,
        "name": "Seedai",
        "price": 50,
        "category": "Traditional",
        "description":
            "Traditional crunchy seedai prepared with rice flour and urad dal.",
    },

    {
        "id": 12,
        "name": "Pepper Cashews",
        "price": 120,
        "category": "Nuts",
        "description":
            "Premium cashews coated with aromatic black pepper and seasoning.",
    },

    {
        "id": 13,
        "name": "Nippattu",
        "price": 55,
        "category": "Traditional",
        "description":
            "Crispy round nippattu prepared with rice flour, peanuts and spices.",
    },

    {
        "id": 14,
        "name": "Chilli Murukku",
        "price": 60,
        "category": "Murukku",
        "description":
            "Traditional murukku with an extra touch of chilli for spice lovers.",
    },

    {
        "id": 15,
        "name": "Onion Pakoda",
        "price": 50,
        "category": "Sev & Pakoda",
        "description":
            "Crispy onion pakoda made with gram flour, fresh onion and spices.",
    },

    {
        "id": 16,
        "name": "Masala Kadalai",
        "price": 60,
        "category": "Nuts",
        "description":
            "Crunchy masala kadalai prepared with peanuts and traditional spices.",
    },

    {
        "id": 17,
        "name": "Cornflakes Mixture",
        "price": 70,
        "category": "Mixture",
        "description":
            "Light and crunchy cornflakes combined with peanuts and savoury spices.",
    },

]


# =====================================================
# SEED PRODUCTS
# =====================================================

def seed_products():

    db = SessionLocal()

    try:

        product_count = db.query(Product).count()

        if product_count > 0:
            return

        for item in SEED_PRODUCTS:

            new_product = Product(

                id=item["id"],

                name=item["name"],

                description=item["description"],

                price=item["price"],

                category=item["category"],

                # FIXED IMAGE URL
                image_url=(
                    f"/uploads/products/"
                    f"snack{item['id']}.jpeg"
                ),

                stock=0,

                status="inactive",
            )

            db.add(new_product)

        db.commit()

        print(
            "Products seeded successfully."
        )

    except Exception as error:

        db.rollback()

        print(
            "Product seeding error:",
            error,
        )

    finally:

        db.close()


seed_products()


# =====================================================
# FIX OLD PRODUCT IMAGE URLS
# =====================================================

def fix_product_image_urls():

    db = SessionLocal()

    try:

        products = db.query(Product).all()

        changed = False

        for product in products:

            if not product.image_url:
                continue

            filename = Path(
                product.image_url
            ).name

            # Existing old value:
            # snack1.jpeg
            #
            # New value:
            # /uploads/products/snack1.jpeg

            if filename.startswith("snack"):

                new_url = (
                    f"/uploads/products/{filename}"
                )

                if product.image_url != new_url:

                    product.image_url = new_url

                    changed = True

        if changed:

            db.commit()

            print(
                "Existing product image URLs fixed successfully."
            )

        else:

            print(
                "Product image URLs are already correct."
            )

    except Exception as error:

        db.rollback()

        print(
            "Product image URL update error:",
            error,
        )

    finally:

        db.close()


fix_product_image_urls()


# =====================================================
# HOME
# =====================================================

@app.get("/")
def home():

    return {
        "message":
            "Sasti Snacks Backend is running"
    }


# =====================================================
# DATABASE TEST
# =====================================================

@app.get("/db-test")
def db_test(
    db: Session = Depends(get_db),
):

    return {
        "message":
            "MySQL Database Connected Successfully"
    }


# =====================================================
# CUSTOMER REGISTER
# =====================================================

@app.post(
    "/customer/register",
    response_model=CustomerResponse,
)
def register_customer(
    customer_data: CustomerRegister,
    db: Session = Depends(get_db),
):

    name = customer_data.name.strip()

    mobile = customer_data.mobile.strip()

    email = (
        customer_data.email.strip()
        if customer_data.email
        else None
    )

    if not name:

        raise HTTPException(
            status_code=400,
            detail="Name is required",
        )

    if not mobile.isdigit() or len(mobile) != 10:

        raise HTTPException(
            status_code=400,
            detail=(
                "Mobile number must contain "
                "exactly 10 digits"
            ),
        )

    if len(customer_data.password) < 6:

        raise HTTPException(
            status_code=400,
            detail=(
                "Password must contain "
                "at least 6 characters"
            ),
        )

    existing_mobile = (
        db.query(Customer)
        .filter(
            Customer.mobile == mobile
        )
        .first()
    )

    if existing_mobile:

        raise HTTPException(
            status_code=400,
            detail="Mobile number already registered",
        )

    if email:

        existing_email = (
            db.query(Customer)
            .filter(
                Customer.email == email
            )
            .first()
        )

        if existing_email:

            raise HTTPException(
                status_code=400,
                detail="Email already registered",
            )

    password_hash = bcrypt.hashpw(
        customer_data.password.encode("utf-8"),
        bcrypt.gensalt(),
    ).decode("utf-8")

    new_customer = Customer(

        name=name,

        mobile=mobile,

        email=email,

        password_hash=password_hash,
    )

    db.add(new_customer)

    db.commit()

    db.refresh(new_customer)

    return new_customer


# =====================================================
# CUSTOMER LOGIN
# =====================================================

@app.post(
    "/customer/login",
    response_model=CustomerResponse,
)
def login_customer(
    customer_data: CustomerLogin,
    db: Session = Depends(get_db),
):

    mobile = customer_data.mobile.strip()

    if not mobile.isdigit() or len(mobile) != 10:

        raise HTTPException(
            status_code=400,
            detail=(
                "Mobile number must contain "
                "exactly 10 digits"
            ),
        )

    customer = (
        db.query(Customer)
        .filter(
            Customer.mobile == mobile
        )
        .first()
    )

    if customer is None:

        raise HTTPException(
            status_code=401,
            detail="Invalid mobile number or password",
        )

    password_valid = bcrypt.checkpw(
        customer_data.password.encode("utf-8"),
        customer.password_hash.encode("utf-8"),
    )

    if not password_valid:

        raise HTTPException(
            status_code=401,
            detail="Invalid mobile number or password",
        )

    return customer


# =====================================================
# ADMIN LOGIN
# =====================================================

@app.post("/admin/login")
def admin_login(
    admin_data: AdminLogin,
):

    username = admin_data.username.strip()

    password = admin_data.password

    if (
        username != ADMIN_USERNAME
        or password != ADMIN_PASSWORD
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid admin username or password",
        )

    return {

        "success": True,

        "message":
            "Admin login successful",

        "token":
            ADMIN_SECRET_TOKEN,
    }


# =====================================================
# ADMIN - GET ALL CUSTOMERS
# =====================================================

@app.get(
    "/admin/customers",
    dependencies=[
        Depends(verify_admin_token)
    ],
)
def get_admin_customers(
    db: Session = Depends(get_db),
):

    customers = (
        db.query(Customer)
        .order_by(Customer.id.desc())
        .all()
    )

    return [

        {
            "id":
                customer.id,

            "name":
                customer.name,

            "mobile":
                customer.mobile,

            "email":
                customer.email,
        }

        for customer in customers
    ]


# =====================================================
# ADMIN SECURITY TEST
# =====================================================

@app.get(
    "/admin/security-check"
)
def admin_security_check(
    _: bool = Depends(
        verify_admin_token
    ),
):

    return {

        "success": True,

        "message":
            "Admin authentication verified successfully",
    }


# =====================================================
# UPLOAD PRODUCT IMAGE
# =====================================================

@app.post(
    "/products/upload-image"
)
async def upload_product_image(
    file: UploadFile = File(...),
):

    allowed_types = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
    ]

    if file.content_type not in allowed_types:

        raise HTTPException(
            status_code=400,
            detail=(
                "Only JPG, JPEG, PNG and WEBP "
                "images are allowed"
            ),
        )

    if not file.filename:

        raise HTTPException(
            status_code=400,
            detail="Invalid image file",
        )

    file_extension = Path(
        file.filename
    ).suffix.lower()

    allowed_extensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".webp",
    ]

    if file_extension not in allowed_extensions:

        raise HTTPException(
            status_code=400,
            detail="Invalid image extension",
        )

    file_name = (
        f"{secrets.token_hex(8)}"
        f"{file_extension}"
    )

    file_path = (
        UPLOAD_DIR / file_name
    )

    contents = await file.read()

    if len(contents) > 5 * 1024 * 1024:

        raise HTTPException(
            status_code=400,
            detail="Image size must be less than 5 MB",
        )

    try:

        with open(
            file_path,
            "wb",
        ) as buffer:

            buffer.write(contents)

    except Exception as error:

        print(
            "Image upload error:",
            error,
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to save image",
        )

    return {

        "success":
            True,

        "image_url":
            f"/uploads/products/{file_name}",
    }


# =====================================================
# CREATE PRODUCT
# =====================================================

@app.post(
    "/products",
    response_model=ProductResponse,
)
def create_product(
    product: ProductCreate,
    db: Session = Depends(get_db),
):

    if product.price < 0:

        raise HTTPException(
            status_code=400,
            detail="Price cannot be negative",
        )

    if product.stock < 0:

        raise HTTPException(
            status_code=400,
            detail="Stock cannot be negative",
        )

    product_name = product.name.strip()

    if not product_name:

        raise HTTPException(
            status_code=400,
            detail="Product name is required",
        )

    existing_product = (
        db.query(Product)
        .filter(
            Product.name.ilike(
                product_name
            )
        )
        .first()
    )

    if existing_product:

        existing_product.description = (
            product.description
        )

        existing_product.price = (
            product.price
        )

        existing_product.category = (
            product.category
        )

        existing_product.stock = (
            product.stock
        )

        # If image is supplied, use it.
        # Otherwise preserve existing image.
        if product.image_url:

            existing_product.image_url = (
                product.image_url
            )

        if existing_product.stock == 0:

            existing_product.status = "inactive"

        else:

            existing_product.status = "active"

        db.commit()

        db.refresh(existing_product)

        return existing_product

    fixed_id = FIXED_PRODUCT_IDS.get(
        product_name
    )

    if fixed_id is not None:

        id_exists = (
            db.query(Product)
            .filter(
                Product.id == fixed_id
            )
            .first()
        )

        if id_exists:

            raise HTTPException(
                status_code=400,
                detail=(
                    f"Product ID {fixed_id} "
                    "is already in use"
                ),
            )

        new_product = Product(

            id=fixed_id,

            name=product_name,

            description=product.description,

            price=product.price,

            category=product.category,

            image_url=product.image_url,

            stock=product.stock,

            status=(
                "inactive"
                if product.stock == 0
                else "active"
            ),
        )

    else:

        used_ids = {

            row[0]

            for row in (
                db.query(Product.id)
                .filter(
                    Product.id >= 18
                )
                .all()
            )
        }

        new_id = 18

        while new_id in used_ids:

            new_id += 1

        new_product = Product(

            id=new_id,

            name=product_name,

            description=product.description,

            price=product.price,

            category=product.category,

            image_url=product.image_url,

            stock=product.stock,

            status=(
                "inactive"
                if product.stock == 0
                else "active"
            ),
        )

    db.add(new_product)

    db.commit()

    db.refresh(new_product)

    return new_product


# =====================================================
# GET ALL PRODUCTS
# =====================================================

@app.get(
    "/products",
    response_model=list[ProductResponse],
)
def get_products(
    db: Session = Depends(get_db),
):

    return (
        db.query(Product)
        .order_by(Product.id)
        .all()
    )


# =====================================================
# GET ONE PRODUCT
# =====================================================

@app.get(
    "/products/{product_id}",
    response_model=ProductResponse,
)
def get_product(
    product_id: int,
    db: Session = Depends(get_db),
):

    product = (
        db.query(Product)
        .filter(
            Product.id == product_id
        )
        .first()
    )

    if product is None:

        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    return product


# =====================================================
# UPDATE PRODUCT
# =====================================================

@app.put(
    "/products/{product_id}",
    response_model=ProductResponse,
)
def update_product(
    product_id: int,
    product_data: ProductCreate,
    db: Session = Depends(get_db),
):

    product = (
        db.query(Product)
        .filter(
            Product.id == product_id
        )
        .first()
    )

    if product is None:

        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    if product_data.price < 0:

        raise HTTPException(
            status_code=400,
            detail="Price cannot be negative",
        )

    if product_data.stock < 0:

        raise HTTPException(
            status_code=400,
            detail="Stock cannot be negative",
        )

    product.name = (
        product_data.name.strip()
    )

    product.description = (
        product_data.description
    )

    product.price = (
        product_data.price
    )

    product.category = (
        product_data.category
    )

    product.stock = (
        product_data.stock
    )

    # =================================================
    # STOCK CONTROLS PRODUCT STATUS AUTOMATICALLY
    # =================================================

    if product.stock == 0:

        product.status = "inactive"

    else:

        product.status = "active"

    # =================================================
    # UPDATE IMAGE ONLY IF PROVIDED
    # =================================================

    if product_data.image_url:

        product.image_url = (
            product_data.image_url
        )

    db.commit()

    db.refresh(product)

    return product


# =====================================================
# CHANGE PRODUCT STATUS
# =====================================================

@app.patch(
    "/products/{product_id}/status",
    response_model=ProductResponse,
)
def update_product_status(
    product_id: int,
    status: str,
    db: Session = Depends(get_db),
):

    product = (
        db.query(Product)
        .filter(
            Product.id == product_id
        )
        .first()
    )

    if product is None:

        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    status = status.lower().strip()

    if status not in [
        "active",
        "inactive",
    ]:

        raise HTTPException(
            status_code=400,
            detail=(
                "Status must be active or inactive"
            ),
        )

    product.status = status

    db.commit()

    db.refresh(product)

    return product


# =====================================================
# UPDATE PRODUCT STOCK
# =====================================================

@app.patch(
    "/products/{product_id}/stock",
    response_model=ProductResponse,
)
def update_product_stock(
    product_id: int,
    stock: int,
    db: Session = Depends(get_db),
):

    product = (
        db.query(Product)
        .filter(
            Product.id == product_id
        )
        .first()
    )

    if product is None:

        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    if stock < 0:

        raise HTTPException(
            status_code=400,
            detail="Stock cannot be negative",
        )

    product.stock = stock

    # Automatically change product status

    if stock == 0:

        product.status = "inactive"

    else:

        product.status = "active"

    db.commit()

    db.refresh(product)

    return product


# =====================================================
# DELETE PRODUCT
# =====================================================

@app.delete(
    "/products/{product_id}"
)
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
):

    product = (
        db.query(Product)
        .filter(
            Product.id == product_id
        )
        .first()
    )

    if product is None:

        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    db.delete(product)

    db.commit()

    return {

        "message":
            "Product deleted successfully",

        "deleted_product_id":
            product_id,
    }


# =====================================================
# CREATE ORDER
# =====================================================

@app.post("/orders")
def create_order(
    order_data: OrderCreate,
    customer_id: int | None = None,
    db: Session = Depends(get_db),
):

    if not order_data.items:

        raise HTTPException(
            status_code=400,
            detail=(
                "Order must contain "
                "at least one product"
            ),
        )

    customer = None

    if customer_id is not None:

        customer = (
            db.query(Customer)
            .filter(
                Customer.id == customer_id
            )
            .first()
        )

        if customer is None:

            raise HTTPException(
                status_code=404,
                detail="Customer not found",
            )

    total_amount = 0

    requested_quantities = {}

    for item in order_data.items:

        if item.quantity <= 0:

            raise HTTPException(
                status_code=400,
                detail=(
                    "Product quantity must "
                    "be greater than zero"
                ),
            )

        requested_quantities[
            item.product_id
        ] = (
            requested_quantities.get(
                item.product_id,
                0,
            )
            + item.quantity
        )

    products_for_order = {}

    for (
        product_id,
        quantity,
    ) in requested_quantities.items():

        product = (
            db.query(Product)
            .filter(
                Product.id == product_id
            )
            .with_for_update()
            .first()
        )

        if product is None:

            raise HTTPException(
                status_code=404,
                detail=(
                    f"Product {product_id} not found"
                ),
            )

        if product.status != "active":

            raise HTTPException(
                status_code=400,
                detail=(
                    f"{product.name} "
                    "is currently unavailable"
                ),
            )

        if product.stock < quantity:

            raise HTTPException(
                status_code=400,
                detail=(
                    f"Only {product.stock} "
                    f"unit(s) of {product.name} "
                    "are available"
                ),
            )

        products_for_order[
            product_id
        ] = product

        total_amount += (
            product.price * quantity
        )

    payment_status = (
        order_data.payment_status
        .lower()
        .strip()
    )

    if payment_status not in [
        "pending",
        "success",
        "failed",
    ]:

        raise HTTPException(
            status_code=400,
            detail=(
                "Payment status must be "
                "pending, success or failed"
            ),
        )

    customer_name = (
        order_data.customer_name
    )

    customer_mobile = (
        order_data.mobile
    )

    if customer is not None:

        customer_name = customer.name

        customer_mobile = customer.mobile

    new_order = Order(

        customer_id=customer_id,

        customer_name=customer_name,

        mobile=customer_mobile,

        address=order_data.address,

        payment_method=(
            order_data.payment_method
        ),

        total_amount=total_amount,

        status="pending",

        payment_status=payment_status,
    )

    db.add(new_order)

    db.flush()

    for item in order_data.items:

        product = products_for_order[
            item.product_id
        ]

        order_item = OrderItem(

            order_id=new_order.id,

            product_id=item.product_id,

            quantity=item.quantity,

            price=product.price,
        )

        db.add(order_item)

        product.stock -= item.quantity

        if product.stock == 0:

            product.status = "inactive"

    db.commit()

    db.refresh(new_order)

    return {

        "message":
            "Order placed successfully",

        "order_id":
            new_order.id,

        "customer_id":
            customer_id,

        "total_amount":
            total_amount,

        "payment_status":
            payment_status,

        "order_status":
            "pending",
    }


# =====================================================
# CUSTOMER - MY ORDERS
# =====================================================

@app.get(
    "/customer/{customer_id}/orders"
)
def get_customer_orders(
    customer_id: int,
    db: Session = Depends(get_db),
):

    customer = (
        db.query(Customer)
        .filter(
            Customer.id == customer_id
        )
        .first()
    )

    if customer is None:

        raise HTTPException(
            status_code=404,
            detail="Customer not found",
        )

    orders = (
        db.query(Order)
        .filter(
            Order.customer_id == customer_id
        )
        .order_by(
            Order.id.desc()
        )
        .all()
    )

    result = []

    for order in orders:

        items = (
            db.query(OrderItem)
            .filter(
                OrderItem.order_id == order.id
            )
            .all()
        )

        order_items = []

        for item in items:

            product = (
                db.query(Product)
                .filter(
                    Product.id == item.product_id
                )
                .first()
            )

            order_items.append({

                "product_id":
                    item.product_id,

                "product_name":
                    (
                        product.name
                        if product
                        else "Product Deleted"
                    ),

                "quantity":
                    item.quantity,

                "price":
                    float(item.price),

                "subtotal":
                    (
                        float(item.price)
                        * item.quantity
                    ),
            })

        result.append({

            "order_id":
                order.id,

            "customer_name":
                order.customer_name,

            "mobile":
                order.mobile,

            "address":
                order.address,

            "payment_method":
                order.payment_method,

            "payment_status":
                order.payment_status,

            "status":
                order.status,

            "total_amount":
                float(order.total_amount),

            "items":
                order_items,
        })

    return result


# =====================================================
# CUSTOMER - GET ORDER STATUS
# =====================================================

@app.get(
    "/orders/{order_id}/status"
)
def get_order_status(
    order_id: int,
    db: Session = Depends(get_db),
):

    order = (
        db.query(Order)
        .filter(
            Order.id == order_id
        )
        .first()
    )

    if order is None:

        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    return {

        "order_id":
            order.id,

        "status":
            order.status,

        "payment_status":
            order.payment_status,

        "total_amount":
            float(order.total_amount),
    }


# =====================================================
# ADMIN - ANALYTICS
# =====================================================

@app.get(
    "/admin/analytics",
    dependencies=[
        Depends(verify_admin_token)
    ],
)
def get_admin_analytics(
    db: Session = Depends(get_db),
):

    total_products = (
        db.query(Product).count()
    )

    active_products = (
        db.query(Product)
        .filter(
            Product.status == "active"
        )
        .count()
    )

    inactive_products = (
        db.query(Product)
        .filter(
            Product.status == "inactive"
        )
        .count()
    )

    total_customers = (
        db.query(Customer).count()
    )

    total_orders = (
        db.query(Order).count()
    )

    pending_orders = (
        db.query(Order)
        .filter(
            Order.status == "pending"
        )
        .count()
    )

    confirmed_orders = (
        db.query(Order)
        .filter(
            Order.status == "confirmed"
        )
        .count()
    )

    preparing_orders = (
        db.query(Order)
        .filter(
            Order.status == "preparing"
        )
        .count()
    )

    out_for_delivery_orders = (
        db.query(Order)
        .filter(
            Order.status == "out_for_delivery"
        )
        .count()
    )

    delivered_orders = (
        db.query(Order)
        .filter(
            Order.status == "delivered"
        )
        .count()
    )

    cancelled_orders = (
        db.query(Order)
        .filter(
            Order.status == "cancelled"
        )
        .count()
    )

    successful_payments = (
        db.query(Order)
        .filter(
            Order.payment_status == "success"
        )
        .count()
    )

    pending_payments = (
        db.query(Order)
        .filter(
            Order.payment_status == "pending"
        )
        .count()
    )

    failed_payments = (
        db.query(Order)
        .filter(
            Order.payment_status == "failed"
        )
        .count()
    )

    revenue_result = (
        db.query(Order.total_amount)
        .filter(
            Order.payment_status == "success"
        )
        .all()
    )

    total_revenue = sum(
        float(row[0] or 0)
        for row in revenue_result
    )

    low_stock_products = (
        db.query(Product)
        .filter(
            Product.stock <= 5,
            Product.status == "active",
        )
        .count()
    )

    out_of_stock_products = (
        db.query(Product)
        .filter(
            Product.stock == 0
        )
        .count()
    )

    return {

        "total_products":
            total_products,

        "active_products":
            active_products,

        "inactive_products":
            inactive_products,

        "total_customers":
            total_customers,

        "total_orders":
            total_orders,

        "pending_orders":
            pending_orders,

        "confirmed_orders":
            confirmed_orders,

        "preparing_orders":
            preparing_orders,

        "out_for_delivery_orders":
            out_for_delivery_orders,

        "delivered_orders":
            delivered_orders,

        "cancelled_orders":
            cancelled_orders,

        "successful_payments":
            successful_payments,

        "pending_payments":
            pending_payments,

        "failed_payments":
            failed_payments,

        "total_revenue":
            round(
                total_revenue,
                2,
            ),

        "low_stock_products":
            low_stock_products,

        "out_of_stock_products":
            out_of_stock_products,
    }


# =====================================================
# ADMIN - GET ALL ORDERS
# =====================================================

@app.get(
    "/admin/orders",
    dependencies=[
        Depends(verify_admin_token)
    ],
)
def get_admin_orders(
    db: Session = Depends(get_db),
):

    orders = (
        db.query(Order)
        .order_by(
            Order.id.desc()
        )
        .all()
    )

    result = []

    for order in orders:

        items = (
            db.query(OrderItem)
            .filter(
                OrderItem.order_id == order.id
            )
            .all()
        )

        order_items = []

        for item in items:

            product = (
                db.query(Product)
                .filter(
                    Product.id == item.product_id
                )
                .first()
            )

            product_name = (
                product.name
                if product
                else "Product Deleted"
            )

            subtotal = (
                float(item.price)
                * item.quantity
            )

            order_items.append({

                "product_id":
                    item.product_id,

                "product_name":
                    product_name,

                "quantity":
                    item.quantity,

                "price":
                    float(item.price),

                "subtotal":
                    subtotal,
            })

        result.append({

            "order_id":
                order.id,

            "customer_id":
                order.customer_id,

            "customer_name":
                order.customer_name,

            "mobile":
                order.mobile,

            "address":
                order.address,

            "payment_method":
                order.payment_method,

            "payment_status":
                order.payment_status,

            "status":
                order.status,

            "total_amount":
                float(order.total_amount),

            "items":
                order_items,
        })

    return result


# =====================================================
# ADMIN - GET ONE ORDER
# =====================================================

@app.get(
    "/admin/orders/{order_id}",
    dependencies=[
        Depends(verify_admin_token)
    ],
)
def get_one_admin_order(
    order_id: int,
    db: Session = Depends(get_db),
):

    order = (
        db.query(Order)
        .filter(
            Order.id == order_id
        )
        .first()
    )

    if order is None:

        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    items = (
        db.query(OrderItem)
        .filter(
            OrderItem.order_id == order.id
        )
        .all()
    )

    order_items = []

    for item in items:

        product = (
            db.query(Product)
            .filter(
                Product.id == item.product_id
            )
            .first()
        )

        order_items.append({

            "product_id":
                item.product_id,

            "product_name":
                (
                    product.name
                    if product
                    else "Product Deleted"
                ),

            "quantity":
                item.quantity,

            "price":
                float(item.price),

            "subtotal":
                (
                    float(item.price)
                    * item.quantity
                ),
        })

    return {

        "order_id":
            order.id,

        "customer_id":
            order.customer_id,

        "customer_name":
            order.customer_name,

        "mobile":
            order.mobile,

        "address":
            order.address,

        "payment_method":
            order.payment_method,

        "payment_status":
            order.payment_status,

        "status":
            order.status,

        "total_amount":
            float(order.total_amount),

        "items":
            order_items,
    }


# =====================================================
# ADMIN - UPDATE ORDER STATUS
# =====================================================

@app.patch(
    "/admin/orders/{order_id}/status",
    dependencies=[
        Depends(verify_admin_token)
    ],
)
def update_order_status(
    order_id: int,
    status_data: OrderStatusUpdate,
    db: Session = Depends(get_db),
):

    order = (
        db.query(Order)
        .filter(
            Order.id == order_id
        )
        .first()
    )

    if order is None:

        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    new_status = (
        status_data.status
        .lower()
        .strip()
    )

    allowed_statuses = [

        "pending",

        "confirmed",

        "preparing",

        "out_for_delivery",

        "delivered",

        "cancelled",
    ]

    if new_status not in allowed_statuses:

        raise HTTPException(
            status_code=400,
            detail=(
                "Invalid order status. "
                "Use: pending, confirmed, "
                "preparing, out_for_delivery, "
                "delivered or cancelled."
            ),
        )

    order.status = new_status

    db.commit()

    db.refresh(order)

    return {

        "message":
            "Order status updated successfully",

        "order_id":
            order.id,

        "status":
            order.status,

        "payment_status":
            order.payment_status,
    }


# =====================================================
# ADMIN - ACCEPT ORDER
# =====================================================

@app.patch(
    "/admin/orders/{order_id}/accept",
    dependencies=[
        Depends(verify_admin_token)
    ],
)
def accept_order(
    order_id: int,
    db: Session = Depends(get_db),
):

    order = (
        db.query(Order)
        .filter(
            Order.id == order_id
        )
        .first()
    )

    if order is None:

        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    if order.status != "pending":

        raise HTTPException(
            status_code=400,
            detail=(
                "Only pending orders "
                "can be accepted."
            ),
        )

    order.status = "confirmed"

    db.commit()

    db.refresh(order)

    return {

        "message":
            "Order accepted successfully",

        "order_id":
            order.id,

        "status":
            order.status,

        "payment_status":
            order.payment_status,
    }