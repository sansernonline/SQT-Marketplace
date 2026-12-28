# Running Docker day to day (Docker Desktop on Windows · a Linux server)

> **One rule:** containers are replaceable, volumes are not. Know which volume holds the data before any `down`, `rm` or `prune`.

Writing an image for production → [`dockerfile.md`](dockerfile.md). Code you do not trust → [`docker-sandbox.md`](docker-sandbox.md).

## Contents

- [Look first](#look-first)
- [Start and stop](#start-and-stop)
- [A container that will not stop, start or answer](#a-container-that-will-not-stop-start-or-answer)
- [Test without touching real data](#test-without-touching-real-data)
- [Disk space](#disk-space)
- [Back up and move a volume](#back-up-and-move-a-volume)

## Look first

`docker compose ls` · `docker ps -a` · `docker volume ls` · `docker system df`. Other projects share the same Docker, so act only on names you recognise, and note what was stopped so you can leave it stopped.

## Start and stop

- **The project name decides which volumes you get.** Compose takes it from `-p`, `COMPOSE_PROJECT_NAME`, the `name:` line, then the folder name. A renamed folder or a forgotten `-p` starts a second, empty copy that looks like lost data. Check with `docker compose ls` and use the same name. To recover: `docker volume ls` to find `<old name>_…`, `docker compose down` (no `-v`) on the empty copy so that it frees the ports, `docker compose -p <old name> up -d`, then write `name: <old name>` in the compose file.
- `docker compose stop` keeps everything. `docker compose down` removes containers and networks and keeps named volumes. **`down -v` deletes the data**: only on the user's word.
- `restart: unless-stopped` brings a service back after a reboot. Prove it with one real reboot.
- After changing `.env` or the compose file run `docker compose up -d`; `restart` keeps the old settings.

## A container that will not stop, start or answer

1. **`docker stop` takes 10 seconds and the exit code is 137:** the app never handled SIGTERM. The main process of a container is process 1, and Linux ignores a signal it has no handler for there ([Docker](https://docs.docker.com/reference/cli/docker/container/run/), read 2026-12-28), so Docker kills it after the grace period ([Docker](https://docs.docker.com/reference/cli/docker/container/stop/), read 2026-12-28).
   - Fix it in the app: on SIGTERM stop taking requests, finish the open ones and the queued writes, then exit 0, all below the grace period. Work that needs longer: raise `stop_grace_period` in compose, or `docker stop -t <seconds>`.
   - Start the app with the exec form, `CMD ["app"]`. The shell form puts `sh` in front, and the signal never arrives.
   - Cannot change the app: `init: true` in compose (`--init`) passes the signal on. It ends the app at once, without finishing its work.
   - Check: `docker stop <name>`, then `docker inspect -f '{{.State.ExitCode}}' <name>` gives 0 in about a second. Repeat with a write in flight and see that it was kept.
2. **It restarts in a loop:** `docker logs --tail 50 <name>` and `docker inspect -f '{{.RestartCount}} {{.State.ExitCode}} {{.State.OOMKilled}}' <name>`.
3. **"Up" but nothing answers:** test from the inside out: in the container, on `127.0.0.1` of the host, then through the public name. A server that listens on `127.0.0.1` inside its own container cannot be reached through a published port.
4. **Reaching a program on the host from a container:** `host.docker.internal` on Docker Desktop. On a Linux server add `extra_hosts: ["host.docker.internal:host-gateway"]`.
5. **Paths in Git Bash:** put `MSYS_NO_PATHCONV=1` in front, or `/data` is rewritten to a Windows path.

## Test without touching real data

Run a second container from the same image, with its own name, new empty volumes, fake secrets and a port on `127.0.0.1`. End the script with a clean-up that also runs after a failure, then check with `docker ps -a` and `docker volume ls` that nothing is left. A `timeout` that kills the script skips the clean-up, so start the script with the same clean-up too.

## Disk space

1. Measure: `docker system df`, and the size of Docker Desktop's disk file (`%LOCALAPPDATA%/Docker/wsl/disk/docker_data.vhdx`).
2. Safe to clear when no build is running: `docker builder prune` (the next build is slower).
3. `docker image prune` removes untagged images. With `-a` it also removes every image that no container uses, other projects' included: list them for the user first.
4. **Never `docker volume prune` or `docker system prune --volumes`** without the user's word for each volume.
5. Deleting inside Docker may not give the space back to Windows, because the disk file can stay large. Compacting it stops every container and needs administrator rights, so plan it with the user. Docker has changed this between versions ([release notes](https://docs.docker.com/desktop/release-notes/), read 2026-12-28): check the notes for the installed version first.

## Back up and move a volume

Stop the writer first, then copy the volume through a small container. `app`, `<project>_data` stand for the names from `docker compose ps` and `docker volume ls`; in Git Bash put `MSYS_NO_PATHCONV=1` before `docker run` and `$(pwd -W)` in place of `$PWD`:

```bash
docker compose stop app
docker run --rm -v <project>_data:/from:ro -v "$PWD":/to alpine tar czf /to/data.tgz -C /from .
docker compose start app
```

Restore into a new, empty volume and open the app on it once. A copy nobody has restored is not a backup yet. Prefer the app's or database's own backup command when it has one, because it works without stopping.
