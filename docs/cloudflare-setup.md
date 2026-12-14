# Cloudflare deployment

This site uses ZFB to emit `dist/` and the Cloudflare CLI to deploy the result as an assets-only Worker, without a Worker entrypoint.

- Worker: `zfb-example-blog`
- Canonical host: https://zfb-example-blog.zudolab.dev/
- Transition host: https://zfb-example-blog.takazudomodular.com/ remains attached during cutover.
- Public version previews: workers.dev preview aliases; production routes are not applied during PR version uploads.

## CI setup

The `Deploy` workflow runs a credential-free build and dry-run on pull requests. Same-repository pull requests can create a non-production Worker version. Main updates deploy the production version and smoke-test the canonical host.

Set repository Actions secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to the existing account. The deployment actor must have permission to deploy the Worker and apply its custom domains. If the token uses zone-scoped routing permissions, cover both `zudolab.dev` and `takazudomodular.com` while both domains are declared in `cloudflare.config.ts`. Do not delete the original domain before validating TLS and the new host's pages and 404 response.

Local verification does not need credentials:

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
pnpm exec cf deploy ./dist --dry-run
pnpm preview
```

See [static assets deployment](https://developers.cloudflare.com/cf/projects/#deploy-a-static-assets-directory) for the supported CLI workflow.
