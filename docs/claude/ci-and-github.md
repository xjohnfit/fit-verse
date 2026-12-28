# CI, deploys and GitHub

- **`main` is protected** by the `Protect main` ruleset (repo Settings → Rules → Rulesets), for admins too: changes go through a squash-merged PR, the `backend`, `frontend`, `mobile` and `trivy` checks must pass, and nobody can force-push or delete the branch. The `ci / …` checks come from a deploy, so never require those: they don't run on PRs.
- **CI and deploy are two workflows on purpose.** Merging to `main` never deploys.
  - `.github/workflows/ci.yml` runs on every PR and every push to `main`, in four jobs: `backend` (build and tests), `frontend` (typecheck and build), `mobile` (typecheck) and `trivy` (a source scan that only reports for now). Don't give it `paths-ignore`, and don't rename its jobs without updating the ruleset: a required check that never runs blocks the PR.
  - `.github/workflows/deploy.yml` runs only by hand, from `main`: `gh workflow run deploy.yml`, or Actions → Deploy → Run workflow. Don't add a push trigger. Its concurrency group never cancels a deploy in progress.
- **A deploy** calls `ci.yml`, then builds both images, scans them (report only for now) and pushes them to Docker Hub as `main-<full sha>` and `latest`. Then it updates the Kubernetes secret `fitverse-secrets` from the GitHub secrets, applies `kubernetes/`, switches to the new images, restarts the pods (they read a Secret only when they start), and checks that the live site and API answer. Dockerfile problems show up here, not in CI.
- Each production deploy gets a GitHub release with a version tag.
- **Pin every third-party action to a full commit SHA**, with the version in a comment. Pass secrets to scripts through `env:`, never as `${{ secrets.X }}` inside `run:`.
- **Cluster:** a Traefik ingress with cert-manager (Let's Encrypt).
  - Backend: 2 replicas on port 5000. Its env comes from the deployment manifest and the secret, never from `.env` files.
  - Frontend: nginx on port 8080 behind a port-80 service.
- Socket.IO state is kept in memory in each pod, with no adapter and no sticky sessions. So with 2 replicas, a socket connected to one pod doesn't see events emitted from the other. Check this first when debugging live messages or online status.
- Mobile ships separately through EAS (`npm run testflight`), not through CI.

## Running a deploy

```bash
gh workflow run deploy.yml       # deploys main
gh run watch                     # follow it
gh release create vX.Y.Z --target main --generate-notes   # after it succeeds
```

The workflows read these GitHub secrets:

| Secret | Used for |
| --- | --- |
| `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN` | Pushing images to Docker Hub |
| `KUBECONFIG` | Base64-encoded kubeconfig for the cluster |
| `MONGO_URI`, `JWT_SECRET` | The API's database and login tokens |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Image uploads |
| `FATSECRET_CONSUMER_KEY`, `FATSECRET_CONSUMER_SECRET` | Food search |

A new backend variable has to be added in four places: the GitHub secret, the `kubectl create secret` step in `deploy.yml`, `kubernetes/backend-deployment.yml`, and `backend/.env.example`. The README's table lists it too.
