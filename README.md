# Laundry POS System

A web-based Laundry Point of Sale (POS) System designed to manage laundry orders, calculate service fees, and track customer transactions efficiently.

## Features

- **Order Management** – Add, view, update, and delete laundry orders.
- **Two Laundry Services** – Wash & Fold and Self Service.
- **Automatic Price Calculation** – Calculates fees based on laundry weight.
- **Self Service Discount** – Automatically applies a ₱50 discount.
- **Order Tracking** – Manage order statuses (Ready and Claimed).
- **XML Export** – Export laundry order records into an XML file.

## Pricing

| Service | Price |
|---|---|
| Wash & Fold | ₱155 per 8 kg |
| Additional Weight | ₱155 per additional 8 kg |
| Self Service | ₱155 per 8 kg, less ₱50 discount |

## Technologies Used

- HTML – Webpage structure
- CSS – User interface and styling
- JavaScript – System functionality
- Node.js – Backend environment
- Express.js – Server and API handling
- JSON Server – Order data storage
- JSON – Data format
- XML – Order data export

## Project Structure

```text
Laundry_POS_Folder_Midterm_Project/
│
├── project.html
├── project_.css
├── project.js
├── db.json
├── server.js
├── orders.xml
├── style.xsl
│
└── rest-test-lab/
    ├── legacy_data.csv
    ├── migrate.js
    ├── package.json
    └── start-lab.bat
```

## How to Run

1. Open the project folder in Visual Studio Code.
2. Open a terminal in the project directory.
3. Install the required dependencies if not yet installed:

   ```bash
   npm install
   ```

4. Start the backend server:

   ```bash
   node server.js
   ```

5. Open `project.html` in your browser or access it through the configured local server.

## Project Purpose

This project aims to simplify laundry shop operations by providing an organized way to manage customer orders, calculate payments, and monitor laundry status.

---

**Developed as a College IT Project in course IT 106.**
