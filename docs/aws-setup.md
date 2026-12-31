# One-time AWS + GitHub setup

Region: **eu-north-1 (Stockholm)**. Replace `<BUCKET>`, `<ACCOUNT_ID>`, `<GITHUB_USER>` and `<REPO>` with real values.

## 1. S3 bucket (static website hosting)

1. Create a bucket named `<BUCKET>` in eu-north-1.
2. Uncheck **Block all public access** for this bucket (it hosts a public sample website) and acknowledge.
3. Properties → Static website hosting → Enable. Index document: `index.html`. Error document: `error.html`.
4. Permissions → Bucket policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadForWebsite",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::<BUCKET>/*"
    }
  ]
}
```

## 2. IAM OIDC identity provider (once per AWS account)

IAM → Identity providers → Add provider → OpenID Connect:

- Provider URL: `https://token.actions.githubusercontent.com`
- Audience: `sts.amazonaws.com`

## 3. IAM role for GitHub Actions

Create role `github-actions-sample-website` with this trust policy (only this repo, only `main`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::<ACCOUNT_ID>:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": "repo:<GITHUB_USER>/<REPO>:ref:refs/heads/main"
        }
      }
    }
  ]
}
```

Attach this inline permissions policy (only this bucket):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ListWebsiteBucket",
      "Effect": "Allow",
      "Action": ["s3:ListBucket", "s3:GetBucketLocation"],
      "Resource": "arn:aws:s3:::<BUCKET>"
    },
    {
      "Sid": "SyncWebsiteObjects",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject", "s3:GetObject"],
      "Resource": "arn:aws:s3:::<BUCKET>/*"
    }
  ]
}
```

## 4. GitHub repository variables

Settings → Secrets and variables → Actions → Variables:

- `AWS_ROLE_ARN` = `arn:aws:iam::<ACCOUNT_ID>:role/github-actions-sample-website`
- `AWS_S3_BUCKET` = `<BUCKET>`

## 5. Deploy

Push to `main` (or run the workflow manually from the Actions tab). The `deploy` job syncs `website/` to S3. Site URL:

```text
http://<BUCKET>.s3-website.eu-north-1.amazonaws.com
```

## Cost note

S3 storage/requests for a tiny sample site are normally a few cents per month or less, but they are not guaranteed free. Delete the bucket, role and repo variables to tear everything down.
