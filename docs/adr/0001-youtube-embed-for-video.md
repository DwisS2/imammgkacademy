# ADR 0001: YouTube Embed sebagai Video Host

## Status
Accepted

## Context
Platform membutuhkan fitur video agar murid bisa belajar mandiri. Pilihannya adalah self-host via Cloudflare Stream (ekosistem R2 sudah ada) atau embed dari YouTube.

## Decision
Gunakan YouTube embed. Admin upload video ke YouTube secara manual, lalu paste URL ke platform.

## Consequences
**Good:**
- Zero storage cost dan zero encoding cost
- CDN dan adaptive streaming ditangani YouTube
- Tidak perlu pipeline upload video baru

**Bad:**
- Konten bisa ditemukan lewat YouTube jika channel tidak di-set private/unlisted
- Platform bergantung pada ketersediaan YouTube
- Tidak bisa enforce DRM atau domain-lock seperti Cloudflare Stream signed URLs
- Migrasi ke self-hosted di masa depan berarti re-upload semua video dan update semua URL di database

## Alternatives Considered
Cloudflare Stream: lebih kontrol, video hanya bisa diputar dari domain kita, tapi biaya ~$5/1000 menit dan perlu build pipeline upload baru.
