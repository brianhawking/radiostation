# Reset local Postgres to match staging
Type: command · Tags: #postgres · #devops · #db

Wipes local DB and pulls a fresh copy from staging snapshot. Run this when your local schema has drifted.

---

```bash
dropdb myapp_dev && createdb myapp_dev
pg_restore --no-owner -d myapp_dev staging_snapshot.dump
rails db:migrate
```

**Warning:** This destroys all local data. Make sure you don't have anything worth keeping.
