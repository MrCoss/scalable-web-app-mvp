# Deployment Notes

## Backend (Render)
1. Connect GitHub repository
2. Create Web Service
3. Build command: npm install
4. Run command: npm start
5. Add environment variables:
   - PORT=5000
   - MONGO_URI=<connection string>
   - JWT_SECRET=<secret>

## Frontend (Vercel)
1. Import repository
2. Set Framework: Next.js
3. Add environment:
   - NEXT_PUBLIC_API_URL=<backend-url>/api
4. Deploy

## Testing Checklist
- Register/Login works
- Dashboard loads tasks
- Create/Delete tasks works
- Deployed URLs accessible publicly
