# Course Instructor

A basic MERN course management app with Cloudinary image upload.

## Features

- Create, read, update, and delete courses
- Cloudinary image upload and replacement
- Search, sorting, filtering, and pagination
- Dashboard with summary stats
- Responsive React UI

## Project Structure

- `backend` - Express, MongoDB, Mongoose, Cloudinary
- `frontend` - Vite, React, React Router, Axios

## Setup

1. Install backend dependencies.

   ```bash
   cd backend
   npm install
   ```

2. Install frontend dependencies.

   ```bash
   cd ../frontend
   npm install
   ```

3. Create environment files from the examples.

   - `backend/.env`
   - `frontend/.env`

4. Start both apps.

   ```bash
   cd backend
   npm run dev
   ```

   ```bash
   cd ../frontend
   npm run dev
   ```

5. Optionally seed sample data.

   ```bash
   cd backend
   npm run seed
   ```

## Environment Variables

### Backend

- `PORT`
- `MONGODB_URI`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CLIENT_URL`

### Frontend

- `VITE_API_URL`

## Publishing to GitHub safely

- **Never commit real secrets.** Keep `backend/.env` and `frontend/.env` out of the repo and use the provided `*.env.example` files.
- **Verify `.gitignore`** includes `.env` (it does by default in this project).
- If you accidentally committed an env file, remove it from the index and commit:

```bash
git rm --cached backend/.env
git commit -m "Remove sensitive env file"
git push
```

- For complete history removal, rotate the exposed credentials and use tools like `git filter-repo` or GitHub's secret scanning to purge sensitive data from history.

- Before pushing, ensure you have created your local env files from examples:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# then edit the files locally to add your real values
```

Follow the earlier deploy steps once secrets are safely local-only.
