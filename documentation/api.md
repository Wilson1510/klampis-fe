# 📡 API Endpoints for TokoKu

## 1. Authentication APIs

| Purpose       | Method | Endpoint             | Description                       |
| ------------- | ------ | -------------------- | --------------------------------- |
| Register user | `POST` | `/api/auth/register` | Create a new user account         |
| Login user    | `POST` | `/api/auth/login`    | Authenticate and return JWT token |
| Logout        | `POST` | `/api/auth/logout`   | Invalidate current session/token  |
| Get user info | `GET`  | `/api/auth/me`       | Return current user profile       |

---

## 2. Category APIs

| Purpose            | Method   | Endpoint              | Description                             |
| ------------------ | -------- | --------------------- | --------------------------------------- |
| Get all categories | `GET`    | `/api/categories`     | Returns all top-level categories        |
| Get category by ID | `GET`    | `/api/categories/:id` | Returns one category with subcategories |
| Create category    | `POST`   | `/api/categories`     | (Admin) Add new category                |
| Update category    | `PUT`    | `/api/categories/:id` | (Admin) Edit category                   |
| Delete category    | `DELETE` | `/api/categories/:id` | (Admin) Remove category                 |

---

## 3. Product APIs

| Purpose           | Method   | Endpoint            | Description                                   |
| ----------------- | -------- | ------------------- | --------------------------------------------- |
| Get all products  | `GET`    | `/api/products`     | Optional filters: `?category_id=`, `?search=` |
| Get product by ID | `GET`    | `/api/products/:id` | Returns product info                          |
| Create product    | `POST`   | `/api/products`     | (Admin) Add new product                       |
| Update product    | `PUT`    | `/api/products/:id` | (Admin) Update product                        |
| Delete product    | `DELETE` | `/api/products/:id` | (Admin) Delete product                        |

---

## 4. SKU APIs

| Purpose                | Method   | Endpoint                 | Description                 |
| ---------------------- | -------- | ------------------------ | --------------------------- |
| Get SKUs for a product | `GET`    | `/api/products/:id/skus` | List all SKUs for a product |
| Get specific SKU       | `GET`    | `/api/skus/:id`          | Returns SKU detail          |
| Create SKU             | `POST`   | `/api/products/:id/skus` | (Admin) Add new SKU         |
| Update SKU             | `PUT`    | `/api/skus/:id`          | (Admin) Edit SKU data       |
| Delete SKU             | `DELETE` | `/api/skus/:id`          | (Admin) Remove SKU          |

---

## 5. Cart APIs

| Purpose               | Method   | Endpoint             | Description                         |
| --------------------- | -------- | -------------------- | ----------------------------------- |
| Get current cart      | `GET`    | `/api/cart`          | Return items in user’s cart         |
| Add item to cart      | `POST`   | `/api/cart`          | Add SKU to cart (`{ sku_id, qty }`) |
| Update cart item      | `PUT`    | `/api/cart/:item_id` | Change quantity                     |
| Remove item from cart | `DELETE` | `/api/cart/:item_id` | Remove item                         |

---

## 6. Checkout / Order APIs

| Purpose             | Method | Endpoint                 | Description                        |
| ------------------- | ------ | ------------------------ | ---------------------------------- |
| Create order        | `POST` | `/api/orders`            | Submit checkout form; create order |
| Get all user orders | `GET`  | `/api/orders`            | List user’s past orders            |
| Get single order    | `GET`  | `/api/orders/:id`        | Order details and status           |
| Update order status | `PUT`  | `/api/orders/:id/status` | (Admin) Update order status        |

---

## 7. Promotions & Banners (Optional)

| Purpose                      | Method            | Endpoint           | Description                        |
| ---------------------------- | ----------------- | ------------------ | ---------------------------------- |
| Get banners                  | `GET`             | `/api/banners`     | Fetch homepage promotional banners |
| Admin add/edit/delete banner | `POST/PUT/DELETE` | `/api/banners/:id` | Manage banners                     |

---

### Summary of Core API Groups

| Group              | Base Path             |
| ------------------ | --------------------- |
| Auth               | `/api/auth/...`       |
| Categories         | `/api/categories/...` |
| Products           | `/api/products/...`   |
| SKUs               | `/api/skus/...`       |
| Cart               | `/api/cart/...`       |
| Orders             | `/api/orders/...`     |
| Banners (optional) | `/api/banners/...`    |
