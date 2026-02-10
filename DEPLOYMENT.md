# Deployment Guide — Portfolio Brilliance

This guide covers deploying both the **backend** (Express + Nodemailer) and the **frontend** (React + Vite) to free hosting platforms.

---

## Prerequisites

- A GitHub account
- A Gmail account with **2-Step Verification** enabled
- A Gmail **App Password** (see [Setup](#1-gmail-app-password-setup) below)

---

## 1. Gmail App Password Setup

Before deploying the backend, you need an App Password so the server can send emails through your Gmail.

1. Go to <https://myaccount.google.com/apppasswords>
2. Sign in with `sarukeshray2912@gmail.com`
3. Under "Select app", choose **Mail**
4. Under "Select device", choose **Other** and type `Portfolio Backend`
5. Click **Generate**
6. Copy the **16-character password** (e.g. `abcd efgh ijkl mnop` — use it without spaces)

> Keep this password safe. You'll paste it as an environment variable during deployment.

---

## 2. Deploy the Backend (Render — Free Tier)

[Render](https://render.com) is the easiest free option for Node.js backends.

### Steps

1. **Push the backend to GitHub**
   - Make sure `backend/.gitignore` includes `node_modules/` and `.env`
   - Push the `portfolio-brilliance` repo (or just the `backend/` folder) to GitHub

2. **Create a Render account** at <https://render.com> (sign up with GitHub)

3. **Create a New Web Service**
   - Click **New → Web Service**
   - Connect your GitHub repo
   - Configure:

     | Setting          | Value                                      |
     | ---------------- | ------------------------------------------ |
     | **Name**         | `portfolio-backend`                        |
     | **Root Directory**| `backend`                                 |
     | **Runtime**      | Node                                       |
     | **Build Command**| `npm install`                              |
     | **Start Command**| `npm start`                                |
     | **Instance Type**| Free                                       |

4. **Add Environment Variables**
   - Go to the **Environment** tab and add:

     | Key           | Value                          |
     | ------------- | ------------------------------ |
     | `EMAIL_USER`  | `sarukeshray2912@gmail.com`    |
     | `EMAIL_PASS`  | Your 16-char Gmail App Password |
     | `PORT`        | `3001`                         |

5. Click **Create Web Service** — Render will build and deploy automatically.

6. **Note your backend URL** — it will look like:
   ```
   https://portfolio-backend-xxxx.onrender.com
   ```

> **Note:** Render's free tier spins down after 15 min of inactivity. The first request after idle will take ~30 seconds. This is normal for the free plan.

---

## 3. Deploy the Frontend (Vercel — Free Tier)

[Vercel](https://vercel.com) is ideal for React/Vite apps.

### Steps

1. **Push the frontend to GitHub** (if not already done)

2. **Set the backend URL as an env variable**
   - In `frontend/`, create a `.env.production` file:
     ```
     VITE_BACKEND_URL=https://portfolio-backend-xxxx.onrender.com
     ```
     Replace the URL with your actual Render backend URL from Step 2.

3. **Create a Vercel account** at <https://vercel.com> (sign up with GitHub)

4. **Import your project**
   - Click **Add New → Project**
   - Select your GitHub repo
   - Configure:

     | Setting              | Value      |
     | -------------------- | ---------- |
     | **Root Directory**   | `frontend` |
     | **Framework Preset** | Vite       |
     | **Build Command**    | `npm run build` |
     | **Output Directory** | `dist`     |

5. **Add Environment Variable** in Vercel's project settings:

   | Key                  | Value                                          |
   | -------------------- | ---------------------------------------------- |
   | `VITE_BACKEND_URL`   | `https://portfolio-backend-xxxx.onrender.com`  |

6. Click **Deploy** — Vercel will build and deploy your frontend.

7. Your site will be live at something like:
   ```
   https://portfolio-brilliance.vercel.app
   ```

---

## 4. Update Backend CORS (Important!)

After deploying, update `backend/server.js` to restrict CORS to your actual frontend domain:

```js
// Replace this:
app.use(cors());

// With this:
app.use(cors({
  origin: [
    "http://localhost:8080",                    // local dev
    "https://portfolio-brilliance.vercel.app",  // your Vercel URL
  ],
}));
```

Then push the change — Render will auto-redeploy.

---

## 5. Alternative Deployment Options

### Backend Alternatives

| Platform       | Free Tier        | Notes                                |
| -------------- | ---------------- | ------------------------------------ |
| **Render**     | ✅ Yes           | Spins down after 15 min idle         |
| **Railway**    | ✅ $5 credit/mo  | No cold starts                       |
| **Fly.io**     | ✅ Yes           | 3 free machines                      |
| **Cyclic**     | ✅ Yes           | Serverless, no cold starts           |

### Frontend Alternatives

| Platform       | Free Tier | Notes                                    |
| -------------- | --------- | ---------------------------------------- |
| **Vercel**     | ✅ Yes    | Best for React/Vite                      |
| **Netlify**    | ✅ Yes    | Very similar to Vercel                   |
| **GitHub Pages** | ✅ Yes  | Static only, needs `HashRouter`          |
| **Cloudflare Pages** | ✅ Yes | Fast global CDN                     |

---

## 6. Quick Reference

### Local Development

```bash
# Terminal 1 — Backend
cd portfolio-brilliance/backend
npm run dev

# Terminal 2 — Frontend
cd portfolio-brilliance/frontend
npm run dev
```

The frontend runs on `http://localhost:8080` and proxies `/api` calls to the backend on `http://localhost:3001`.

### Environment Variables Summary

| Variable          | Where               | Value                              |
| ----------------- | -------------------- | --------------------------------- |
| `EMAIL_USER`      | Backend (Render)     | `sarukeshray2912@gmail.com`       |
| `EMAIL_PASS`      | Backend (Render)     | Gmail App Password                |
| `PORT`            | Backend (Render)     | `3001`                            |
| `VITE_BACKEND_URL`| Frontend (Vercel)    | Your Render backend URL           |

---

## Troubleshooting

| Issue                           | Solution                                                      |
| ------------------------------- | ------------------------------------------------------------- |
| Emails not sending              | Check `EMAIL_PASS` is correct — must be an **App Password**, not your Gmail login password |
| CORS errors in browser          | Add your Vercel URL to the `cors()` origin array in `server.js` |
| Backend returns 503             | Render free tier cold start — wait ~30s and retry             |
| Form submits but no email       | Check Render logs: Dashboard → Your Service → Logs            |
| `Invalid login` error in logs   | Regenerate the App Password and update the env var on Render  |
