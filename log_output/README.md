# Log output app

Firstly I have built the image and pushed it the to repository:

- `docker build -t sdzol/log-output-app:1.1 .`
- `docker push sdzol/log-output-app:1.1`

Then I created deployment and displayed the logs:

- `kubectl create deployment log-output-dep --image=sdzol/log-output-app`
- `kubectl logs -f log-output-dep-...`

After that, this logs are visable in terminal:

```
2026-12-03T17:41:16.842Z: 58827d7f-304b-48f4-b225-5751df69a503
2026-12-03T17:41:21.846Z: 58827d7f-304b-48f4-b225-5751df69a503
2026-12-03T17:41:26.857Z: 58827d7f-304b-48f4-b225-5751df69a503
2026-12-03T17:41:31.864Z: 58827d7f-304b-48f4-b225-5751df69a503
2026-12-03T17:41:36.873Z: 58827d7f-304b-48f4-b225-5751df69a503
2026-12-03T17:41:41.876Z: 58827d7f-304b-48f4-b225-5751df69a503
2026-12-03T17:41:46.879Z: 58827d7f-304b-48f4-b225-5751df69a503
```