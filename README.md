# Bodhio: how to go live

1. Unzip. Create a free GitHub account, make a **private** repository, choose "uploading an existing file" and drag in all the files. (If `.env.example` is hidden on your computer, you can skip it.)
2. In Railway: New Project > Deploy from GitHub repo > pick the repository.
3. In the same project: Create > Database > PostgreSQL.
4. Open your website service > Variables and add:
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}`
   - `ADMIN_PASSWORD` = a long password of your own
   - `CONTACT_EMAIL` and `CONTACT_PHONE` (optional, yours are built in)
5. Deploy, then Settings > Networking > Generate Domain.
6. Test: send an enquiry, then open `/admin/leads` (username `admin`). The table is created automatically.

Run on your own computer: `npm install`, set the variables, `npm start`.

## Simulated
Both demos use fictional data in the browser. Notifications are not really sent.

## Not yet built
Demos for dashboard, documents, inventory and assistant; Google Analytics and Meta Pixel; email alerts for new enquiries.
