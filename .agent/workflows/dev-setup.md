---
description: Setup development environment for COSS monorepo
---

# COSS Development Environment Setup

// turbo-all

## 1. Install Dependencies

```bash
cd /home/jos/root/josbert.dev/coss && bun install
```

## 2. Create Environment Files

### For UI App
```bash
cat > /home/jos/root/josbert.dev/coss/apps/ui/.env.local << 'EOF'
NEXT_PUBLIC_APP_URL=http://localhost:4000/ui
NEXT_PUBLIC_COSS_URL=http://localhost:3000
NEXT_PUBLIC_ORIGIN_URL=http://localhost:4001
EOF
```

### For WWW App
```bash
cat > /home/jos/root/josbert.dev/coss/apps/www/.env.local << 'EOF'
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_COSS_UI_URL=http://localhost:4000/ui
EOF
```

### For Origin App
```bash
cat > /home/jos/root/josbert.dev/coss/apps/origin/.env.local << 'EOF'
NEXT_PUBLIC_APP_URL=http://localhost:4001/origin
NEXT_PUBLIC_COSS_URL=http://localhost:3000
NEXT_PUBLIC_COSS_UI_URL=http://localhost:4000/ui
EOF
```

## 3. Build Registry (for UI app)

```bash
cd /home/jos/root/josbert.dev/coss/apps/ui && bun run registry:build
```

## 4. Start Development Server

### All Apps
```bash
cd /home/jos/root/josbert.dev/coss && bun run dev
```

### UI App Only (recommended for component development)
```bash
cd /home/jos/root/josbert.dev/coss && bun run dev --filter=ui
```

## Access Points

| App | URL |
|-----|-----|
| UI Library | http://localhost:4000/ui |
| WWW | http://localhost:3000 |
| Origin | http://localhost:4001 |

## Troubleshooting

### Port Already in Use
```bash
lsof -i :4000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Cache Issues
```bash
cd /home/jos/root/josbert.dev/coss && bun run clean && bun install
```
