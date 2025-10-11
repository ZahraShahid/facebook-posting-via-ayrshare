## Facebook Posting via Ayrshare

Tiny Express server that lets you post to Facebook via the Ayrshare API and fetch history + analytics.

### What It Does
* POST text posts
* POST image posts (caption + image URL)
* Get posting history
* Get analytics for a post

### Quick Start
```bash
git clone https://github.com/ZahraShahid/facebook-posting-via-ayrshare.git
cd facebook-posting-via-ayrshare
npm install
```
Create a `.env`:
```env
AYR_API_KEY=YOUR_AYRSHARE_API_KEY
PORT=4000 # optional
```
Run it:
```bash
node server.js
```
Server: http://localhost:4000

### Endpoints
| Method | Path | Purpose |
|--------|------|---------|
| POST | /api/post-text | Post plain text |
| POST | /api/post-image | Post image + caption |
| GET | /api/history | List prior posts |
| GET | /api/analytics/:id | Analytics for Ayrshare post ID |

### Examples
Post text:
```bash
curl -X POST http://localhost:4000/api/post-text \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello Facebook 🌍"}'
```
Post image:
```bash
curl -X POST http://localhost:4000/api/post-image \
  -H "Content-Type: application/json" \
  -d '{"caption":"Sunset","imageUrl":"https://example.com/sunset.jpg"}'
```
History:
```bash
curl http://localhost:4000/api/history
```
Analytics:
```bash
curl http://localhost:4000/api/analytics/AYR_POST_ID
```

### Minimal Code Shape
`server.js` wires Express + Axios, builds headers:
```js
Authorization: Bearer <AYR_API_KEY>
```
Base URL used: https://api.ayrshare.com/api

### Add More Platforms
Edit the `platforms: ["facebook"]` array when posting. Include any supported platforms (e.g. "instagram", "linkedin").

### Common Gotchas
* import error: ensure `"type": "module"` is in `package.json`.
* 401: wrong or missing `AYR_API_KEY`.
* Endpoint not found: base must be `https://api.ayrshare.com/api`.
* No Facebook post: ensure the Facebook account is connected in Ayrshare dashboard.

### Environment Vars
| Name | Required | Notes |
|------|----------|-------|
| AYR_API_KEY | Yes | From Ayrshare dashboard |
| PORT | No | Defaults to 4000 |

### Extend
Ideas: schedule posts (send `scheduleDate`), support multiple platforms, add delete endpoint, cache analytics.

### License
ISC

### Links
[Ayrshare Docs](https://www.ayrshare.com/docs) · [Dashboard](https://www.ayrshare.com) · [Issues](../../issues)

---
Fast, tiny, purpose-built. Enjoy!