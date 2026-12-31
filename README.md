# ShopNova — E-commerce Store Frontend with GitHub Actions CI/CD to AWS

A static e-commerce store UI (hero, categories, searchable/filterable/sortable product grid, cart counter, wishlist, deal countdown, newsletter) with a complete CI/CD pipeline:

- **CI** (`.github/workflows/ci-cd.yml`, `ci` job): runs on every push and pull request — Python tests plus a JavaScript syntax check.
- **CD** (`deploy` job): runs only from `main` after CI passes. GitHub Actions authenticates to AWS with **OIDC** (short-lived credentials, no stored AWS access keys) and syncs `website/` to an Amazon S3 static-website bucket in **eu-north-1 (Stockholm)**.

## Project layout

```text
website/                 Static storefront (index.html, styles.css, script.js, error.html)
tests/test_site.py       CI tests
.github/workflows/       CI/CD pipeline
docs/aws-setup.md        One-time AWS + GitHub setup (bucket, IAM OIDC role, variables)
```

## Required GitHub repository variables

Settings → Secrets and variables → Actions → **Variables**:

| Variable | Example |
|---|---|
| `AWS_ROLE_ARN` | `arn:aws:iam::123456789012:role/github-actions-sample-website` |
| `AWS_S3_BUCKET` | `sample-website-aws-cicd-<unique-suffix>` |

See `docs/aws-setup.md` for the exact bucket policy, IAM trust policy, and permissions policy.

## Run locally

```bash
python3 -m http.server 8000 --directory website
# open http://localhost:8000
```

## Live URL format

```text
http://<AWS_S3_BUCKET>.s3-website.eu-north-1.amazonaws.com
```

> Note: S3 website endpoints serve HTTP. For HTTPS and a custom domain, put Amazon CloudFront in front of the bucket. Products, prices and checkout are sample/demo data.
