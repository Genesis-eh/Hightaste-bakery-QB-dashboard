# High Taste Bakery — QuickBooks Multi-Branch Dashboard

A multi-branch aggregation tool for High Taste Bakery, pulling production, raw material, and sales data from each branch's QuickBooks Online account to compare performance and capital utilization in one unified view.

## Problem

High Taste Bakery operates multiple branches, each with its own QuickBooks Online account for accounting. QuickBooks has no native way to compare branches side-by-side — there's no single view of which branches are over- or under-utilizing capital relative to sales output. This project builds that missing aggregation layer.

## Tech Stack

- **Backend:** Node.js / Express
- **QuickBooks Integration:** node-quickbooks (QuickBooks Online API wrapper)
- **Database:** SQLite3
- **Config:** dotenv

## Architecture (current design)

```
Branch 1 QuickBooks Account ─┐
Branch 2 QuickBooks Account ─┼──► node-quickbooks ──► aggregation layer ──► SQLite ──► dashboard
Branch 3 QuickBooks Account ─┘
```

## Features

**Done**
- [x] Project scaffolding and dependencies (Express, node-quickbooks, SQLite3, dotenv)
- [x] Defined multi-branch aggregation architecture

**In Progress**
- [ ] QuickBooks OAuth 2.0 connection per branch
- [ ] Pulling production, raw material, and sales data via the QuickBooks API
- [ ] Storing aggregated records in SQLite

**Planned**
- [ ] Cross-branch comparison dashboard (capital utilization, raw material spend, sales)
- [ ] Branch-level alerts for over-/under-utilization
- [ ] Historical trend view per branch

## Setup

```bash
git clone https://github.com/Genesis-eh/Hightaste-bakery-QB-dashboard.git
cd Hightaste-bakery-QB-dashboard
npm install
cp .env.example .env   # add your QuickBooks app credentials
npm start
```

You'll need a QuickBooks Developer account and a sandbox company to test against:
https://developer.intuit.com/

## Roadmap

1. Finish QuickBooks OAuth 2.0 connection for a single branch
2. Pull and normalize production/sales/raw-material data into SQLite
3. Extend to multiple branch accounts
4. Build the comparison dashboard UI

## Motivation

Built by [Genesis Enemuoh](https://github.com/Genesis-eh) to solve a real operational gap at her family's bakery business, High Taste Bakery.
