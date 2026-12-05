# FundMe: how to put the website online

No coding needed. You will make four free accounts, paste a few keys and press Deploy. Allow about an hour.
Investors never have to verify their identity on this site. The site never touches an investor's money: a pledge is only a note of interest.

## What you need

| Account | What it does | Cost |
| --- | --- | --- |
| GitHub | Holds the website files | Free |
| Supabase | Database and email login | Free to start |
| Vercel | Runs the website and connects your domain | Free while testing. Vercel's free plan is for non-commercial use only, so switch to a paid plan before you take real boost payments |
| Razorpay | Takes boost payments (do this last) | Fee per payment |

## Step 1. Put the files on GitHub

1. Unzip `fundme-site.zip` on your computer.
2. On github.com click **New repository**, name it `fundme`, keep it Private, click **Create**.
3. Click **uploading an existing file** and drag in everything inside the unzipped `fundme-site` folder. Click **Commit changes**.

## Step 2. Set up the database (Supabase)

1. On supabase.com click **New project**. Pick a name and a password, and choose the Mumbai region.
2. Open **SQL Editor**, click **New query**, paste everything from the file `supabase/schema.sql`, click **Run**. You should see "Success".
3. Open **Project Settings > API**. Keep this page open. You need three things from it: the **Project URL**, the **anon public** key and the **service_role** key. The service_role key is secret. Never share it.

## Step 3. Put the website online (Vercel)

1. On vercel.com sign in with GitHub, click **Add New > Project** and pick your `fundme` repository.
2. Open **Environment Variables** and add these, one by one:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | the Project URL from Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | the service_role key |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` (your real domain, no slash at the end) |
| `PAYMENTS_MODE` | `demo` |

3. Click **Deploy**. When it finishes you get a temporary address ending in `.vercel.app`. Open it. The site should load.

## Step 4. Connect your domain

1. In Vercel open your project, then **Settings > Domains**, type your domain and click **Add**.
2. Vercel shows one or two DNS records. Where you bought the domain (GoDaddy, Hostinger, Namecheap and so on), open **DNS settings** and add exactly those records.
3. Wait 10 to 60 minutes. Your domain now shows the site, with the padlock (https).

## Step 5. Make login emails work

1. In Supabase open **Authentication > URL Configuration**.
2. Set **Site URL** to `https://yourdomain.com`.
3. Under **Redirect URLs** add `https://yourdomain.com/**`. Click **Save**.
4. Important: Supabase's built-in email sender only sends a few emails per hour. Before you invite real people, open **Authentication > SMTP Settings** and connect a free email sender such as Brevo or Resend. Without this, people will see "We could not send the link".

## Step 6. Take real payments (do this last)

Boosts work in demo mode first: they are recorded and nothing is charged. When you are ready for real money:

1. Create an account at razorpay.com and finish their business verification. Razorpay asks for this to activate the account. Visitors to your site are never asked.
2. In the Razorpay dashboard add your **bank account** under settlements. Boost payments reach that account.
3. Open **Account & Settings > API Keys** and generate a key. Add two variables in Vercel: `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`.
4. Open **Webhooks**, add `https://yourdomain.com/api/razorpay/webhook`, tick **payment.captured**, and choose a secret of your own. Add that same secret in Vercel as `RAZORPAY_WEBHOOK_SECRET`.
5. In Vercel change `PAYMENTS_MODE` from `demo` to `razorpay`, then open **Deployments** and click **Redeploy**.
6. Test with a small boost first. Razorpay has a Test Mode with fake cards for this.

## Step 7. Appear on Google

1. Go to search.google.com/search-console and add your domain. Follow the steps to prove it is yours.
2. Open **Sitemaps** and submit `https://yourdomain.com/sitemap.xml`.
3. Google finds new startups on its own after that. Showing up in search results takes days to weeks.

The site works in Chrome, Safari, Edge and Firefox, on phones and computers.

## Good to know

- Vercel's free (Hobby) plan allows personal, non-commercial use only. Once real money flows through the site, upgrade the project to Vercel Pro.
- Boosts are advertising fees for the Top 50 and are labelled as paid placement on the page.
- Investor pledges only record interest. If you ever want the site to hold investors' money for startup shares, talk to a lawyer first. Raising money from the public for shares is regulated in India.
- If something breaks after a change, Vercel keeps old versions under **Deployments**. You can restore one with a click.

## Taking boost payments by UPI (no payment gateway)

1. In Supabase, open SQL Editor, paste `supabase/upi-migration.sql` and run it once.
2. In Vercel, set `PAYMENTS_MODE=upi`, `NEXT_PUBLIC_UPI_ID` (your UPI ID, like name@bank) and `ADMIN_EMAILS` (the email you log in with).
3. When someone boosts, they pay by UPI and enter the reference number (UTR). Open `/admin` on your site, check your UPI app or bank statement, and press Approve. Only approved boosts count in the Top 50.
