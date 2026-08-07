// Aggregation layer — combines production, raw material, and sales data
// across multiple branch QuickBooks accounts into one unified view.
// Status: in progress — single-branch pull working toward multi-branch aggregation

/**
 * Fetches and aggregates data across all connected branches.
 * TODO: load connected branches from SQLite instead of hardcoding,
 * and pull real QuickBooks data per branch (Purchases, Invoices, Items).
 */
async function fetchBranchData() {
  const branches = []; // e.g., [{ id, name, realmId, credentials }, ...]

  // Placeholder shape until multi-branch pulling is implemented
  const results = branches.map((branch) => ({
    branchId: branch.id,
    branchName: branch.name,
    rawMaterialSpend: null,
    unitsProduced: null,
    salesTotal: null,
    capitalUtilization: null,
  }));

  return {
    branches: results,
    generatedAt: new Date().toISOString(),
  };
}

module.exports = { fetchBranchData };
