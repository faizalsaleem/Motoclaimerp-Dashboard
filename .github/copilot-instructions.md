# GitHub Copilot Instructions — Motoclaimerp-Dashboard (Super Admin Console)

## Repository Overview
`Motoclaimerp-Dashboard` is the dedicated Super Administrator Control Center for the **MotoClaim ERP** ecosystem. It provides global oversight, multi-tenant administrative controls, unified polymorphic master taxonomy management, role-based access control (RBAC), and consolidated financial analytics across all repair workshops.

## Architecture & Tech Stack
- **Framework**: React 18+ (TypeScript), Vite, Tailwind CSS, Lucide Icons
- **State & Storage**: Unified local & API service abstraction (`MasterService`, `AdminUserService`, `RBACService`, `AnalyticsService`)
- **Themes**: Tri-mode system (`dark`, `light`, `aurora`)
- **Internationalization**: Bilingual (`en`, `hi`) via `react-i18next`

## Core Modules & Entities

### 1. Unified Polymorphic Masters (`content_type`)
All platform master records are managed with a strict polymorphic `content_type` attribute:
- `PARTS`: OEM part numbers, descriptions, HSN codes (8708), default GST slabs, material classification, part sections.
- `SERVICES`: Labour operations, SAC codes (998714), standard hours, skill levels, paint clear coat flags.
- `MAKES`: Vehicle manufacturers and brand codes (Maruti, Hyundai, Tata, Mahindra, Toyota, etc.).
- `MODELS`: Vehicle models and variants mapped to make codes with engine CC and segment categories.
- `FUEL_TYPES`: Powertrain types (Petrol, Diesel, CNG, EV, Strong Hybrid, Mild Hybrid, LPG).
- `PART_SECTIONS`: Damage area impact zones (Front End, Hood, Left/Right Quarter, Doors, Roof, Underbody, Rear End).
- `INSURERS`: Motor insurance companies with GSTIN, portal URLs, claim desk emails, contact points, and cashless tie-up statuses.
- `CUSTOM`: Dynamic user-defined master categories.

### 2. Admin & Staff Management
- Complete onboarding and life-cycle management for staff accounts (`SUPER_ADMIN`, `ADMIN`, `GARAGE_ADMIN`, `GARAGE_OPERATOR`, `AUDITOR`, `SALES_ADMIN`, `SUPPORT`).
- Garage scoping rules (`*` for all or list of assigned workshop UUIDs).
- Status control (`ACTIVE`, `INACTIVE`, `SUSPENDED`) and password reset mechanisms.

### 3. Role-Based Access Control (RBAC)
- 30+ granular capability permissions across 10 modules (Invoices, Job Cards, Estimates, Receipts, Supporting Split, Garages, Masters, MIS, RBAC, Settings).
- System-immutable preset roles and dynamically configurable custom roles.

### 4. Consolidated Reports & Telemetry
- Aggregated financial turnover, GST liability collection (CGST, SGST, IGST), repair cycle turn-around-time (TAT).
- Insurer claim distribution and workshop leaderboard rankings.

## Conventions
- Do NOT hardcode pricing or tax rates without referencing GST compliance guidelines.
- Always validate `content_type` when creating or querying master entries.
- Maintain full TypeScript typing in `src/types/index.ts`.
