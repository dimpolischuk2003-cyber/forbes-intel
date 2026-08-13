# Upload this project to GitHub

Upload the **contents of this folder** to the root of the `forbes-intel` repository.

Do not upload a `.env` file or any Supabase secrets. The required variables are already configured in Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`

After the GitHub commit, Vercel should redeploy automatically.

The Supabase migrations are included for source control. If `001_initial.sql` and `002_seed_catalog.sql` were already run successfully in Supabase, do not run them again just because you re-uploaded the repository.
