// High Taste Bakery — QuickBooks Multi-Branch Dashboard
// Entrypoint — status: scaffolding, QuickBooks connection in progress

require("dotenv").config();
const express = require("express");
const QuickBooks = require("node-quickbooks");
const { setupDatabase } = require("./src/db");
const { fetchBranchData } = require("./src/aggregation");

const app = express();
app.use(express.json());

setupDatabase();

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "hightaste-bakery-qb" });
});

// Connects to a single branch's QuickBooks account.
// TODO: support multiple branches by looping over stored branch credentials.
function getQBClient() {
  return new QuickBooks(
    process.env.QB_CONSUMER_KEY,
    process.env.QB_CONSUMER_SECRET,
    process.env.QB_TOKEN,
    false, // no token secret needed for OAuth2
    process.env.QB_REALM_ID,
    process.env.QB_ENVIRONMENT === "sandbox", // use sandbox
    true, // enable debugging
    null, // minor version
    "2.0", // oauth version
    process.env.QB_TOKEN_SECRET
  );
}

// Pull raw material purchases for the connected branch
// TODO: map QuickBooks Purchase objects into our raw-material schema
app.get("/api/branch/purchases", (req, res) => {
  const qbo = getQBClient();
  qbo.findPurchases({}, (err, purchases) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch purchases." });
    }
    res.json(purchases);
  });
});

// Pull sales (invoices/sales receipts) for the connected branch
// TODO: map into our sales schema and store in SQLite
app.get("/api/branch/sales", (req, res) => {
  const qbo = getQBClient();
  qbo.findInvoices({}, (err, invoices) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch sales." });
    }
    res.json(invoices);
  });
});

// Aggregated cross-branch view
// TODO: pull real per-branch data once multiple branches are connected
app.get("/api/dashboard", async (req, res) => {
  try {
    const data = await fetchBranchData();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch dashboard data." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`High Taste Bakery QB dashboard running on port ${PORT}`));
