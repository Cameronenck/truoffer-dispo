# TruOffer Dispo Site — Setup Checklist

## ✅ Already Done
- Site deployed: https://truoffer-dispo.netlify.app
- GitHub repo: https://github.com/Cameronenck/truoffer-dispo
- Slack connected: #truoffer-dispo-chat (channel C06SB5EH04W)
- 3 demo properties live to preview design
- Interest form → Slack notifications wired up

## 🔧 2 Steps Remaining (Cam does these)

### Step 1 — Create the Google Sheet (5 min)

1. Go to [sheets.new](https://sheets.new) (creates a new Google Sheet)
2. Name it: **TruOffer Dispo**
3. **Tab 1**: Rename to `TruOffer Dispo`, add these headers in row 1:
   ```
   A: Property Address
   B: City
   C: State
   D: Zip
   E: Asking Price
   F: ARV
   G: Repair Estimate
   H: Property Type
   I: Beds
   J: Baths
   K: Sqft
   L: Year Built
   M: Deal Type
   N: Status
   O: Photo URL
   P: Description / Notes
   Q: Date Added
   ```
4. **Tab 2**: Add a new sheet tab named `Buyer Inquiries`, headers in row 1:
   ```
   A: Date    B: Name    C: Email    D: Phone    E: Company    F: Property    G: Asking Price    H: Message    I: Timestamp
   ```
5. **Share the sheet**: Click Share → Anyone with the link → Viewer
6. Copy the Sheet ID from the URL: `https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit`

### Step 2 — Set the Sheet ID on Netlify (2 min)

Go to: https://app.netlify.com/projects/truoffer-dispo/environment-variables

Add these env vars:
- `VITE_GOOGLE_SHEET_ID` = *(your Sheet ID from Step 1)*
- `GOOGLE_SHEET_ID` = *(same Sheet ID — used by the serverless function for writes)*

Then redeploy: Site Settings → Deploys → Trigger Deploy → Deploy site

### Optional: Service Account for Sheet Write-back
The "Buyer Inquiries" tab auto-fill requires a Google service account with Editor access.
Share the sheet with: `hermes@truoffer-kpi.iam.gserviceaccount.com` (or provide the actual service account)
Set `GOOGLE_SERVICE_ACCOUNT_JSON` env var to the JSON content of the service account key file.

---

## How to Add a Deal

1. Open the `TruOffer Dispo` sheet
2. Add a new row with property details
3. Set Status = `Available`
4. Site refreshes automatically every 5 minutes (or on page load)

## Deal Statuses
- `Available` → Green badge, shows by default
- `Under Contract` → Yellow badge, shows by default
- `Sold` → Gray badge, hidden by default (buyers can toggle to see)

## Domain
Point `deals.truoffer.co` (or your preferred subdomain) to Netlify:
1. Netlify: Site Settings → Domain management → Add custom domain
2. Add CNAME record: `deals.truoffer.co` → `truoffer-dispo.netlify.app`
