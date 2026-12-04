# Study Notes

A study-notes app with a React frontend and a Django REST API.

## Run locally

Start the Django backend from the project root:

```bash
source .venv/bin/activate
python manage.py migrate
python manage.py runserver
```

In a second terminal, start the React frontend:

```bash
cd frontend
npm ci
npm run dev
```

The frontend uses `http://localhost:8000/api` by default. Local SQLite data is
kept in `db.sqlite3` and is not included in Git.

## Deploy on Render

Deploy the backend and frontend as separate services, and use a Render
PostgreSQL database for production.

### Django backend

Create a Python web service from the repository root.

- Build command: `pip install -r requirements.txt`
- Start command: `python manage.py migrate && python manage.py collectstatic --no-input && gunicorn studynotes.wsgi:application --bind 0.0.0.0:$PORT`

Set these environment variables for the backend:

- `DJANGO_SECRET_KEY`: generate a new secret value in Render.
- `DJANGO_DEBUG`: `false`
- `DJANGO_ALLOWED_HOSTS`: the backend host name, without `https://`.
- `DATABASE_URL`: the Render PostgreSQL connection string.
- `CORS_ALLOWED_ORIGINS`: the frontend URL, including `https://`.
- `CSRF_TRUSTED_ORIGINS`: the frontend URL, including `https://`.

### React frontend

Create a Render Static Site from the same repository.

- Root directory: `frontend`
- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Environment variable `VITE_API_BASE_URL`: `https://<backend-host>/api`
- Add a rewrite from `/*` to `/index.html` so React Router can load app pages.

After the frontend has a URL, set that URL in the backend's
`CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` variables, then redeploy the
backend.

The existing local SQLite database is not copied to Render. The deployed
PostgreSQL database starts separately.
