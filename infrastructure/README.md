# Infrastructure - 1.11.

## Getting started

To set up the app for this exercise, use the scripts that are located in the root directory of this repository.

### `setup.sh`

Setup local env:

- creates a k3d cluster
- creates a dir for the services
- builds the images and imports them into the k3d cluster

**Usage:**

```bash
./setup.sh [command]
```

| Command           | Description                                         |
| ----------------- | --------------------------------------------------- |
| `all` or _(none)_ | Creates the cluster and builds the images (default) |
| `create`          | Creates the cluster                                 |
| `images`          | Builds the images and imports them into the cluster |
| `delete`          | Deletes the cluster                                 |

### `deploy.sh`

Applies the manifests to the cluster.

**Usage:**

```bash
./deploy.sh [command]
```

| Command  | Description                     |
| -------- | ------------------------------- |
| _(none)_ | Applies the manifests (default) |
| `delete` | Deletes the deployment          |

## Quick start

```bash
./setup.sh
./deploy.sh
```
