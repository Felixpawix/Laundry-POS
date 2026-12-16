const API = "http://localhost:3000/orders";

// =======================
// PRICING RULES
// =======================
const baseWeight = 8;
const basePrice = 155;
const extraCharge = 155;

function calculateBaseTotal(weight) {
  if (weight <= baseWeight) return basePrice;

  const extraWeight = weight - baseWeight;
  const extraBlocks = Math.ceil(extraWeight / baseWeight);

  return basePrice + (extraBlocks * extraCharge);
}

function calculateTotal(weight, service) {
  let total = calculateBaseTotal(weight);

  if (service === "Self Service") {
    total -= 50;
  }

  return Math.max(0, total);
}


// ID GENERATOR (001, 002, 003 ONLY)
function generateID(data) {
  if (!Array.isArray(data) || data.length === 0) return "001";

  const numericIDs = data
    .map(item => Number(item.id))
    .filter(id => !isNaN(id));

  const maxID = numericIDs.length > 0 ? Math.max(...numericIDs) : 0;

  return String(maxID + 1).padStart(3, "0");
}

// SAFE HTML
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// RENDER TABLE
function renderOrders(data) {
  const tbody = document.getElementById("tableBody");

  if (!Array.isArray(data) || data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">No orders found</td></tr>`;
    return;
  }

  tbody.innerHTML = data.map(order => `
    <tr>
      <td>${order.id}</td>
      <td>${escapeHtml(order.customerName)}</td>
      <td>${escapeHtml(order.service)}</td>
      <td>${order.weight}</td>
      <td>₱${order.total}</td>
      <td>${escapeHtml(order.status)}</td>
      <td>
        <button onclick="updateStatus('${order.id}')">Update</button>
        <button onclick="deleteOrder('${order.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}


// FETCH ORDERS
function fetchOrders() {
  fetch(API)
    .then(res => res.json())
    .then(renderOrders)
    .catch(err => {
      console.error("FETCH ERROR:", err);
      document.getElementById("tableBody").innerHTML =
        `<tr><td colspan="7">Error loading data</td></tr>`;
    });
}

// ADD ORDER
function addOrder() {
  const nameEl = document.getElementById("name");
  const weightEl = document.getElementById("weight");
  const serviceEl = document.getElementById("service");

  const name = nameEl.value.trim();
  const weight = Number(weightEl.value);
  const service = serviceEl.value;

  if (!name || weight <= 0) {
    alert("Please enter valid data.");
    return;
  }

  fetch(API)
    .then(res => res.json())
    .then(data => {
      const newOrder = {
        id: generateID(data),
        customerName: name,
        service,
        weight,
        total: calculateTotal(weight, service),
        status: "Pending"
      };

      return fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrder)
      });
    })
    .then(() => {
      nameEl.value = "";
      weightEl.value = "";
      fetchOrders();
    })
    .catch(err => console.error("ADD ERROR:", err));
}

// UPDATE STATUS
function updateStatus(id) {
  fetch(`${API}/${id}`)
    .then(res => res.json())
    .then(order => {
      const flow = {
        Pending: "Processing",
        Processing: "Ready",
        Ready: "Claimed",
        Claimed: "Claimed"
      };

      const updatedOrder = {
        ...order,
        status: flow[order.status] || "Pending"
      };

      return fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedOrder)
      });
    })
    .then(fetchOrders)
    .catch(err => console.error("UPDATE ERROR:", err));
}


// DELETE ORDER
function deleteOrder(id) {
  fetch(`${API}/${id}`, {
    method: "DELETE"
  })
    .then(fetchOrders)
    .catch(err => console.error("DELETE ERROR:", err));
}


// EXPORT XML REPORT
function exportXML() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      return fetch("http://localhost:3001/export-xml", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orders: data })
      });
    })
    .then(() => {
      window.open("http://localhost:3001/orders.xml", "_blank");
    })
    .catch(err => console.error("XML EXPORT ERROR:", err));
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("addBtn").addEventListener("click", addOrder);
  document.getElementById("exportXmlBtn").addEventListener("click", exportXML);
  fetchOrders();
});