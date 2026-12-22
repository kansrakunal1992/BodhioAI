# Bodhio: go live

1. **Supabase:** create a project (Mumbai region). Click Connect, copy the **Session pooler** URI and put your database password in place of `[YOUR-PASSWORD]` (letters and numbers avoid errors). The leads table is created automatically, with row level security on.
2. **GitHub:** upload all unzipped files to a private repository.
3. **Railway:** New Project > Deploy from GitHub repo. In the service's Variables add the values below.
4. Settings > Networking > Generate Domain.
5. Send a test enquiry, check `/admin/leads` (username `admin`) and try each language.

| Variable | Needed? | Where to get it |
|---|---|---|
| DATABASE_URL | Yes | Supabase Session pooler URI |
| ADMIN_PASSWORD | Yes | Choose a long one |
| GOOGLE_TRANSLATE_API_KEY | For languages | Google Cloud: enable billing and Cloud Translation API, create a key restricted to that API, set a budget alert |
| RESEND_API_KEY | For email alerts | resend.com, sign up with kunal@quorumvault.org |
| ALERT_FROM | No | Sender on a domain verified in Resend |
| GA_ID | No | Google Analytics measurement ID (G-...) |
| META_PIXEL_ID | No | Meta Events Manager |
| CONTACT_EMAIL, CONTACT_PHONE | No | Already built in |

PORT is set by Railway.

## Limits
Demos are simulated and their screens stay in English, as do form error messages and the admin page. Other pages are machine translated.
