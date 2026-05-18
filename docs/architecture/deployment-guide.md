# Deployment Guide

- Run PostgreSQL, Redis, and S3-compatible storage as managed services in production.
- Terminate TLS at ingress or reverse proxy and forward trusted headers.
- Mount JWT keys through secret management, not environment defaults.
- Run Prisma migrations before promoting new API versions.
- Scale API and web horizontally; Redis and Postgres remain shared backing services.
- Ship logs centrally and alert on failed payments, login spikes, and readiness failures.

