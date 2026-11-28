# ImRabo Workspace

## Local development

Copy the tracked .env.example file to .env.local and set VITE_API_BASE_URL to the backend origin, without the /api/v1 suffix. Then run pnpm install and pnpm dev.

Only VITE_API_BASE_URL configures the backend API endpoint. Local .env* files are ignored by Git; .env.example is the tracked template.

## Deployments

The main branch is production and the staging branch is the testing environment. Both builds are assembled into one GitHub Pages artifact so a staging update cannot replace production.

- Production: https://imrabo.github.io/workspace/
- Staging: https://imrabo.github.io/workspace/staging/

Configure these GitHub Actions Environment secrets:

| GitHub Environment | Secret name |
| --- | --- |
| production | VITE_API_BASE_URL |
| staging | VITE_API_BASE_URL |

Set each secret to the corresponding backend API origin, without the /api/v1 suffix. The deployment workflow checks that both secrets are present before publishing either version.
