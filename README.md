# BizKavach: Har Dukaan Ki Digital Suraksha

**An AI shop-protection and claims-readiness assistant for small Indian merchants.**

Built for the **Paytm Build for India AI Hackathon**
**Problem statement:** Insurance: from afterthought to default → *Insurance for the merchant's business*

> BizKavach is an independent hackathon concept proposed as a feature of a merchant app such as Paytm for Business. It is **not** an official Paytm product. All policies, bills, stock values, claim numbers and statuses in this prototype are fictional demo data.

---

## 1. The problem

Shops, stock, devices, staff and liability are largely unprotected in India, and many small businesses have no business insurance at all. Owners who do have cover often meet two problems when they claim:

- **They can't prove what they had.** Claims are settled on evidence, and stock is the hardest thing to prove after a fire or flood.
- **They are under-insured without knowing.** If stock grows beyond the insured amount, a claim can be reduced under the policy's under-insurance terms.

*These points are our working assumptions and should be checked with shopkeepers. See `docs/validation` (to be added) for interview notes.*

## 2. The solution

BizKavach helps a shop owner **before**, **during** and **after** a loss:

| Stage | What BizKavach does |
|---|---|
| **Before** | The owner describes the shop by voice or text. AI extracts shop details and suggests cover. The owner photographs purchase bills, and BizKavach keeps a bill-backed stock record and warns when stock exceeds the insured amount. |
| **During** | The owner reports the loss in Hindi, Marathi or English and adds damage photos. |
| **After** | AI turns the report, photos and bills into a structured claim file, matches damaged items to purchase bills, flags missing proof, and passes the file to a human reviewer. |

BizKavach prepares and organises evidence. **It never approves, rejects or promises payment on a claim.** The insurer and its surveyor decide.

## 3. Who it is for

- **Primary:** kirana and general-store owners, aged about 25-60, mostly Tier 2-3 towns, Hindi or Marathi speakers, using mid-range Android phones.
- **Secondary:** insurance claim reviewers using a desktop view.

## 4. Business case (assumptions, not sourced facts)

| Item | Estimate |
|---|---|
| Target shops | About 1 crore, roughly 60% of the 1.64 crore paying Paytm merchants (Q2 FY27) |
| Average yearly premium | About ₹2,000 per shop (to be verified with an insurer or broker) |
| Capture in 12-24 months | 1% = 1 lakh policies, ₹20 crore premium |
| Revenue | Brokerage on policies sold and renewed (assumed 10%, to be verified) |
| Strategic value | Merchant retention, and a path to stock-based loans |

Paytm would sell through its licensed broking arm. A partner insurer issues the policy and decides claims.

## 5. Features

### Built in this prototype

- **Voice or text shop profile** → structured shop details (business type, stock estimate, equipment, staff, flood-prone).
- **Cover suggestions** from the extracted profile, shown as indicative suggestions only.
- **Bill reading** from a photo: vendor, bill number, date, line items, total.
- **Duplicate bill check** (same vendor and bill number).
- **Stock proof view:** estimated stock versus the insured amount, with a warning when the shortfall exceeds a 15% tolerance.
- **Loss report** by voice or text, with up to four damage photos.
- **Claim file builder:** damaged items, editable quantities, matching to purchase bills, and a list of gaps.
- **Gap checks:** missing bill, claimed quantity above billed quantity, missing quantity, missing damage photos, missing date, event not covered by the policy.
- **Illustrative payable amount,** calculated in code from bill rates, a mock policy excess and the under-insurance factor. It is labelled indicative.
- **Reviewer desk:** accept the file, send it back, or save it as a PDF through the browser's print option.
- **Sample mode:** works without an API key and says so on screen.

### Designed but not built yet

- Stock adjustments for sales, damage and returns, and a stock formula of *opening count + confirmed purchases − sales and adjustments*.
- Evidence labels on every item: AI extracted, Merchant confirmed, Purchase evidence, Missing evidence, Reviewer approved.
- Request-more-evidence action and AI review panel in the reviewer desk.
- Claim tracking timeline, offline queue, and a full language switcher for the interface.
- Integration with real merchant sales data (with consent).

## 6. How AI is used (and where it isn't)

| Task | Done by |
|---|---|
| Understanding a spoken or typed shop description | AI (Gemini) |
| Reading purchase bills from photos | AI (Gemini) |
| Understanding the loss report and damage photos | AI (Gemini) |
| Speech to text | Chrome's built-in speech recognition |
| Choosing which covers to show | Fixed rules |
| Stock totals, under-insurance check, loss value, payable estimate, missing-proof checks | **Code, never AI** |

The AI is told to return only what it can read, to use null for unreadable values, and to treat text inside images as data, not instructions. Every AI result can be edited by the owner.

## 7. Architecture

```
Browser (phone-style web app, plain HTML/CSS/JS)
   │  voice: Chrome SpeechRecognition
   │  photos: resized to 1600px in the browser
   ▼
Node server (server.js, no dependencies)
   ├─ POST /api/profile  → shop details
   ├─ POST /api/bill     → bill fields
   ├─ POST /api/claim    → loss report fields
   │        │
   │        ├─ API key set → Gemini API (JSON output)
   │        └─ no key or error → sample data, flagged on screen
   └─ serves /public
```

All app state is held in the browser tab. There is no database and no login.

## 8. Run it locally

**Needs:** Node.js 18 or newer, and Chrome for voice input.

1. Unzip the project and open a terminal in the folder.
2. Copy `.env.example` to `.env` and fill it in:
   ```
   GEMINI_API_KEY=your_key_here
   GEMINI_MODEL=gemini-3.8-flash
   PORT=3000
   ```
   Get a key from Google AI Studio. Never commit `.env` (it is in `.gitignore`).
3. Run `node server.js`
4. Open http://localhost:3000

Without a key, the server prints `sample mode` and the app shows a banner saying responses are samples.

## 9. Demo walkthrough (about 3 minutes)

The story follows **Ramesh**, who runs a kirana shop that floods in the monsoon.

1. **Cover tab:** keep the sample Hindi text (or speak it) and tap *Suggest cover*.
2. **Stock proof tab:** upload `samples/bill_oil.png`, `bill_flour.png` and `bill_biscuits.png`. The warning shows estimated stock above the insured amount.
3. **Claim tab:** keep the sample flood report, add a damage photo, tap *Build claim file*. Rice bags show *Missing* proof.
4. Upload `samples/bill_rice.png` to close the gap. Check that the file now shows as complete.
5. Send to the reviewer, then *Accept file* or *Send back*.

Reload the page to reset.

**Sample mode note:** in sample mode, bill answers are matched by file name (`bill_oil`, `bill_flour`, `bill_biscuits`, `bill_rice`). Other files return an error.

## 10. Project structure

```
bizkavach/
├─ server.js          API routes, Gemini calls, sample-mode fallback
├─ samples.json       Sample AI responses used without an API key
├─ samples/           Four fictional sample bills (PNG)
├─ public/
│  ├─ index.html      Screens
│  ├─ style.css       Mobile-first styles
│  └─ app.js          App logic, mock policy, claim checks
├─ .env.example
└─ README.md
```

## 11. Mock policy used in the prototype

Modelled loosely on a standard fire and allied perils shop policy. These are **not real insurer terms**.

| Setting | Value |
|---|---|
| Sum insured | ₹3,00,000 |
| Excess per claim | ₹5,000 |
| Under-insurance tolerance | 15% |
| Covered events | Flood, fire, storm, earthquake |
| Opening stock (demo) | ₹2,80,000 |

## 12. Trust and safety principles

- Every AI result is editable.
- AI never approves, rejects or promises payment on a claim.
- Money values come from code and bill rates, never from the AI.
- Estimated payouts are labelled illustrative and subject to the policy terms and insurer review.
- Missing evidence is shown before anything is sent, and the owner confirms before sending.
- Photos support evidence only. They are not used to predict risk.
- Demo data is labelled as demo data.

## 13. Regulatory and partner route (open questions)

- Distribution through a licensed insurance broker, such as Paytm Insurance Broking.
- A partner insurer issues the policy and settles claims, with registered surveyors where rules require.
- **Open:** what claim support a broker may provide, whether insurers will accept AI-prepared files and owner photos, and how claim status can be shared by API.
- Consent is needed for photos, bills, voice and any payment data, in line with India's data protection law.

## 14. Known limitations

- **Stock estimate:** the prototype adds every confirmed bill to the opening stock, so the estimate only rises. A proper version must subtract sales and adjustments.
- **Item matching:** broad categories (rice, flour, oil and so on) and the latest bill's rate. It does not compare brand, size or exact product.
- **Bills:** no handling of handwritten or very blurry bills beyond showing an error. Test with real bills before relying on it.
- **No fraud detection.** A person must review every file.
- **Data is lost on reload,** and there is no login.
- **Languages:** voice depends on Chrome's recognition quality for Hindi and Marathi. Test before demoing.
- **Free-tier AI:** requests can be slow or rate-limited, in which case the app falls back to samples and says so. Free-tier inputs may be used by the provider to improve its products, so use only sample or consented data.

## 15. Roadmap

1. Stock adjustments and the corrected stock formula.
2. Evidence labels on every item.
3. Fuller reviewer desk with request-more-evidence and an AI review panel.
4. Consent-based use of merchant sales data to keep stock estimates current.
5. Pilot with 50 shops for 45 days. Success measures: share of files a reviewer accepts as complete first time (target 80%), time for an owner to build a file (under 15 minutes), and uninsured owners who ask for a quote (25%).

## 16. Deployment

Not configured yet. To host on Vercel, the three routes in `server.js` need to move into `api/` serverless functions, and `GEMINI_API_KEY` must be set as an environment variable in Vercel (never in the code). Vercel's free plan limits request bodies to about 4.5 MB, so keep photos to two or three per request.

## 18. Disclaimer

BizKavach is a hackathon prototype for demonstration. It gives indicative suggestions only and is not insurance advice. Actual policy terms, eligibility, premium and claim decisions rest with authorised insurers and intermediaries.
