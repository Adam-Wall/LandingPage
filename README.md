# adamwall.dev

Personal React landing page for Adam Wall, with resume content, selected project themes, contact links, and a small blog section.

## Local Development

This repo is a Vite React app. Use Node.js 20.19+ or 22.12+ so the Vite 7 toolchain runs cleanly.

```powershell
npm install
npm run generate:assets
npm run dev
```

Build the static site:

```powershell
npm run build
```

The production output is written to `dist/`.

## Content

Most page copy lives in `src/data.js`. Update that file to change skills, experience, project cards, and blog posts.

## AWS Hosting

Recommended setup for `adamwall.dev`:

1. Request an AWS Certificate Manager public certificate in `us-east-1` for `adamwall.dev` and `www.adamwall.dev`.
2. Validate the certificate with DNS records at the DNS provider for the domain.
3. Deploy the CloudFormation template:

```powershell
aws cloudformation deploy `
  --stack-name adamwall-dev-site `
  --template-file infra/cloudfront-s3.yml `
  --parameter-overrides CertificateArn=arn:aws:acm:us-east-1:ACCOUNT_ID:certificate/CERTIFICATE_ID
```

4. Build and upload the site:

```powershell
npm run build
aws s3 sync dist s3://BUCKET_NAME --delete
aws cloudfront create-invalidation --distribution-id DISTRIBUTION_ID --paths "/*"
```

5. Point DNS at the CloudFront distribution domain from the stack output.

For `www.adamwall.dev`, create a CNAME record to the CloudFront distribution domain. For the apex domain `adamwall.dev`, use a DNS provider feature such as ALIAS, ANAME, or CNAME flattening. If your current DNS provider does not support that for the apex domain, moving DNS hosting to Route 53 is the simplest AWS-native option because Route 53 supports alias A/AAAA records to CloudFront.

## Notes

The S3 bucket stays private. CloudFront reads from it through Origin Access Control, redirects HTTP to HTTPS, serves `index.html` by default, and maps 403/404 responses back to `index.html` so future client-side routes work.
