# Course Instructor

[Browse the live course catalog](https://course-instructor.vercel.app/) · [View dashboard](https://course-instructor.vercel.app/dashboard)

Browse, filter and edit a course catalog in React. The dashboard shows summary statistics. The Express API validates course details, stores records in MongoDB through Mongoose and handles image uploads with Cloudinary.

## Local setup

Start MongoDB and use Node.js 22.12+ with npm. Run each block from the repository root in a separate terminal.

```sh
cd backend && npm ci
cp -n .env.example .env
# Configure Cloudinary in backend/.env for image uploads.
npm run dev
```

```sh
cd frontend && npm ci
cp -n .env.example .env
npm run dev
```

Open [localhost:5173](http://localhost:5173) and check [API health](http://localhost:5000/api/health). Keep Cloudinary secrets in the backend and only the public API URL in the frontend.

**Data warning** · The optional backend seed script deletes all courses before inserting sample records. Use it only on a disposable database.

## [API](backend/src/routes/courseRoutes.js)

| Method | Path | Purpose |
| --- | --- | --- |
| GET, POST | `/api/courses` | List or create |
| GET, PUT, DELETE | `/api/courses/:id` | Read, update or remove |
| GET | `/api/courses/stats/summary` | Dashboard totals |

Use the multipart field `image` for course images.
