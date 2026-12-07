# Deploying RSK Company Website to Netlify

The site is a static Next.js export. Netlify builds it from the `main` branch
and publishes the `out/` directory. Netlify also provisions and renews HTTPS
certificates for custom domains, so hosting does not depend on issuing an AWS
ACM certificate in `us-east-1`.

## Connect the repository

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Connect the GitHub repository `rsktechnologies/RSKCompanyWebsite`.
3. Use the `main` branch for production. Netlify reads the build command,
   publish directory, and Node.js version from [`netlify.toml`](./netlify.toml).
4. Deploy the site and confirm its Netlify-provided URL loads successfully.

The GitHub Actions workflow runs type checking, linting, tests, and a production
build as CI validation. Netlify's GitHub integration handles deployment when
changes are pushed.

## Point rsktech.net to Netlify

Add `rsktech.net` as the site's custom domain in **Netlify → Domain management**.
Add `www.rsktech.net` too if you want both hostnames, and choose which one is
the primary domain.

The domain is registered at Namecheap. Check which nameservers are currently
authoritative: if they point to Route 53, make DNS changes in the `rsktech.net`
Route 53 hosted zone, not Namecheap Advanced DNS. Otherwise, make the changes
in the active DNS provider. Follow the exact DNS records Netlify shows for the
domain. Keep existing MX, TXT, and other records that are still needed for
email or other services. Do not change nameservers unless you intend to move
DNS hosting as well.

Wait for Netlify to verify the domain and issue its HTTPS certificate. Keep the
existing site available until `https://rsktech.net` (and `www`, if configured)
loads correctly over HTTPS.

## Local verification

```bash
npm ci
npm run typecheck
npm run lint
npm test -- --runInBand
npm run build
```

The static site output is generated in `out/`.
