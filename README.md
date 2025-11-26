# Raycast Confetti Webhook

Triggers Raycast confetti via HTTP webhook.

## Usage
```bash
node confetti-server.mjs
```

POST to `http://<your-mac-ip>:3019/confetti` to trigger confetti.

## Test

### Single confetti
```bash
curl -X POST http://localhost:3019/confetti
```

### Mega confetti (200 rapid-fire confetti)
```bash
curl -X POST http://localhost:3019/confetti \
  -H "Content-Type: application/json" \
  -d '{"type": "mega"}'
```
