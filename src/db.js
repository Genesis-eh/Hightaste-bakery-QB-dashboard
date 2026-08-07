// SQLite database setup — stores aggregated branch data locally
// Status: in progress

const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "bakery.sqlite");

function setupDatabase() {
  const db = new sqlite3.Database(DB_PATH);

  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS branches (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        realm_id TEXT NOT NULL UNIQUE
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS branch_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        branch_id INTEGER NOT NULL,
        raw_material_spend REAL,
        units_produced INTEGER,
        sales_total REAL,
        capital_utilization REAL,
        recorded_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (branch_id) REFERENCES branches (id)
      )
    `);
  });

  db.close();
  console.log("Database ready:", DB_PATH);
}

module.exports = { setupDatabase, DB_PATH };
