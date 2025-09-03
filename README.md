# Globetrek MERN App (Vercel Ready)

This is a Vercel-ready single repo for your MERN project.

## Deployment Steps
1. Push this repo to GitHub.
2. Import into Vercel.
3. Set Environment Variable in Vercel:
   - `MONGO_URI` = your MongoDB Atlas connection string
4. Deploy 🚀

## Structure
- `client/` = React frontend (Vite)
- `api/` = Express routes as Vercel serverless functions
- `lib/dbConnect.js` = MongoDB connection helper
- `models/` = Mongoose models
