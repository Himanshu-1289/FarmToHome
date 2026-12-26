#  FarmDirect – Farm-to-Home Marketplace

## 1. About the Project

FarmDirect is an online farm-to-home marketplace that connects farmers directly with customers.

Traditionally, agricultural products pass through multiple middlemen before reaching customers. This can reduce farmers' earnings and increase prices for consumers.

FarmDirect aims to solve this problem by allowing farmers to sell their fresh fruits and vegetables directly to customers through an online platform.

The platform also includes AI-based produce quality inspection (planned integration) and delivery partner support to help deliver products from farms to customers.

### Our Main Goals

- Help farmers sell their products directly to customers.
- Reduce the involvement of middlemen.
- Provide fresh fruits and vegetables at reasonable prices.
- Help customers order agricultural products online.
- Provide delivery opportunities for delivery partners.
- Introduce AI-based quality checking for agricultural products.

---

## 2. How FarmDirect Works

FarmDirect has three main users:

###  Farmer
- Register and log in.
- Add fruits and vegetables for sale.
- Enter product name, price, quantity and description.
- View customer orders.
- Confirm orders.

###  Customer
- Register and log in.
- Browse available fruits and vegetables.
- Search and filter products.
- Add products to the cart.
- Place orders.
- View order details and delivery status.

###  Delivery Partner
- Register and log in.
- View available delivery orders.
- Accept delivery requests.
- Update delivery status.

---

## 3. System Architecture

The FarmDirect application follows a three-layer architecture.

1. Frontend – User interface.
2. Backend – Business logic and API management.
3. Database – Stores application information.

### Architecture Diagram

```mermaid
flowchart TD
    A[FarmDirect Users]

    A --> B[Customer]
    A --> C[Farmer]
    A --> D[Delivery Partner]

    B --> E[React Frontend]
    C --> E
    D --> E

    E --> F[Express.js Backend API]

    F --> G[Authentication]
    F --> H[Product Management]
    F --> I[Order Management]
    F --> J[Delivery Management]
    F --> K[Quality Image Upload]

    G --> L[(SQLite Database)]
    H --> L
    I --> L
    J --> L

    K --> M[Image Upload Storage]

    N[Future AI Quality Inspection] -. Planned .-> K
```

### How the Architecture Works

**Frontend – React.js**

The frontend is the part of the application users interact with.

It provides:
- Login and registration pages.
- Farmer dashboard.
- Customer marketplace.
- Shopping cart.
- Delivery partner dashboard.
- Order management pages.

**Backend – Node.js and Express.js**

The backend processes requests from the frontend.

It handles:
- User registration and login.
- Password hashing and authentication.
- Product creation and management.
- Customer order processing.
- Stock quantity updates.
- Delivery acceptance and status updates.
- Quality inspection image uploads.

**Database – SQLite**

SQLite stores the application's structured data.

It includes:
- User information.
- Farmer details.
- Product information.
- Customer orders.
- Order items.
- Delivery information.

Passwords are stored as secure hashes instead of plain text.

---

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | Backend API |
| SQLite | Database |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Multer | Image uploads |
| CSS | Application styling |

---

## 5. Project Folder Structure

```text
FarmDirect/
│
├── client/
│   ├── index.html
│   ├── package.json
│   │
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── style.css
│
├── server/
│   ├── db.js
│   ├── index.js
│   └── farmdirect.db
│
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

### Explanation of Important Files

- `client/` – Contains the React frontend.
- `server/` – Contains backend APIs and database logic.
- `main.jsx` – Starts the React application.
- `App.jsx` – Contains the main application interface.
- `style.css` – Contains frontend styling.
- `db.js` – Creates and manages the SQLite database.
- `index.js` – Contains backend API routes and server configuration.
- `package.json` – Contains project dependencies and scripts.
- `.env.example` – Provides an example environment configuration.
- `.gitignore` – Prevents private and unnecessary files from being uploaded to GitHub.

---

## 6. How to Install and Run the Project

### Requirements

Install the following software:

1. Node.js
2. npm
3. Git
4. Visual Studio Code

### Step 1: Download the Project

Clone the GitHub repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Or download the project ZIP and extract it.

### Step 2: Open the Project

Open the project folder in Visual Studio Code.

Open the terminal and navigate to the folder containing the main `package.json`.

```powershell
cd farmdirect
```

### Step 3: Install Backend Dependencies

```bash
npm install
```

### Step 4: Install Frontend Dependencies

```bash
npm run install:all
```

### Step 5: Start the Application

```bash
npm run dev
```

### Step 6: Open the Application

Open your browser and visit:

```text
http://localhost:5173
```

The frontend and backend development servers should now be running.

---

## 7. Demo Login Details

The project includes sample farmer accounts.

| Role | Email | Password |
|---|---|---|
| Farmer | farmer@farmdirect.demo | demo123 |
| Farmer | meera@farmdirect.demo | demo123 |

Customers and delivery partners can register through the application.

---

## 8. Main Features

### User Authentication
- User registration.
- User login.
- Role-based access.
- Password hashing.
- JWT authentication.

### Product Management
- Farmers can add products.
- Product name and description.
- Product price and quantity.
- Product search and categories.

### Shopping and Orders
- Customers can browse products.
- Add products to cart.
- Place orders.
- Stock quantity is updated when orders are created.

### Delivery Management
- Delivery partners can view available orders.
- Accept delivery requests.
- Update delivery status.

### Quality Inspection
- Supports uploading produce images for quality inspection.
- Actual AI-based quality classification is not yet integrated.

---

## 9. Future Enhancements

The following features can be added in future versions:

1. AI-based fruit and vegetable quality detection.
2. Online payment gateway integration.
3. GPS-based delivery tracking.
4. Farmer verification system.
5. Customer ratings and reviews.
6. Admin dashboard.
7. Real-time order notifications.
8. Advanced analytics for farmers.
9. Multilingual support.
10. Cloud database and image storage.

---

## 10. Current Project Limitations

This is a working MVP (Minimum Viable Product), not yet a production-ready marketplace.

- AI quality inspection is currently a placeholder; no trained AI model is connected.
- Online payments are simulated.
- Delivery matching uses a simple first-accept approach.
- GPS tracking is not implemented.
- Product quality approval and advanced admin moderation are not implemented.
- Production deployment requires additional security, backups and monitoring.

---

## 11. Project Objective

The main objective of FarmDirect is to create a transparent digital marketplace that connects farmers and consumers directly.

By reducing unnecessary intermediaries, FarmDirect aims to improve farmers' earnings, provide affordable fresh produce to customers and create delivery opportunities.

**FarmDirect – From Farm to Home, Fresh and Direct! **

---

