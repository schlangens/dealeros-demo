# Dealer OS — concept demo

A clickable, multi-rooftop automotive **Dealer Operating System** concept: CRM,
sales workflow, native desking, inventory, role-specific reporting, an embedded
AI assistant, and a security/audit posture screen — with role-based access
visibly enforced across three roles. Built for an Upwork proposal.

> Phase 1 concept demo. Mock data only — no real customer or vehicle records.

**Live:** https://dealeros-demo.vercel.app

## Stack
- Next.js 16 (App Router) + TypeScript + React 19
- Tailwind v4 (design tokens) + ported design system
- State via React context (`lib/store.tsx`); mock data in `lib/data.ts`
- No backend — all data is in-repo mock data

## Roles (RBAC enforced)
- **Sales Consultant** — Dashboard, CRM (own pipeline), Desking, Inventory
- **Sales Manager** — adds Reports + team data, can approve deals
- **General Manager** — adds Security & Audit, All-Rooftops rollup, full access

## Develop
```bash
npm install && npm run dev   # http://localhost:3000
npm run build
```
