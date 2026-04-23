# Deployment Guide

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

## Production Build

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## Docker Deployment

### Build Docker Image
```bash
docker build -t kv-cognition:latest .
```

### Run Docker Container
```bash
docker run -p 3000:3000 kv-cognition:latest
```

### Docker Compose
```bash
# Development with hot reload
docker-compose --profile dev up dev

# Production
docker-compose up app
```

## Cloud Deployment

### Vercel (Recommended)

1. Push code to GitHub repository
2. Import repository to Vercel dashboard
3. Configure environment variables
4. Deploy with one click

```bash
# Using Vercel CLI
npm install -g vercel
vercel login
vercel
```

### AWS ECS

```bash
# Push image to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com
docker tag kv-cognition:latest <account>.dkr.ecr.us-east-1.amazonaws.com/kv-cognition:latest
docker push <account>.dkr.ecr.us-east-1.amazonaws.com/kv-cognition:latest

# Deploy with ECS task definition
aws ecs register-task-definition --cli-input-json file://task-definition.json
aws ecs update-service --cluster production --service kv-cognition --force-new-deployment
```

### Google Cloud Run

```bash
# Configure gcloud
gcloud config set project PROJECT_ID

# Build and deploy
gcloud run deploy kv-cognition \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Kubernetes

```bash
# Build and push image
docker build -t gcr.io/PROJECT_ID/kv-cognition:latest .
docker push gcr.io/PROJECT_ID/kv-cognition:latest

# Create deployment
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml

# Scale replicas
kubectl scale deployment kv-cognition --replicas=3
```

## Environment Variables

For production, configure:

```bash
# Application
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.kv-cognition.com
NEXT_PUBLIC_API_KEY=<your-api-key>

# Feature Flags
NEXT_PUBLIC_ENABLE_REAL_TIME_UPDATES=true
NEXT_PUBLIC_UPDATE_INTERVAL_MS=3000
```

## Monitor & Scale

### Health Checks
- Docker: Configured in Dockerfile
- Kubernetes: liveness and readiness probes
- Application: `/health` endpoint

### Scaling Strategy
- Set minimum replicas: 2
- Set maximum replicas: 10
- Trigger scaling at: 70% CPU, 80% memory

### Monitoring
- Application monitoring: PM2, New Relic, or Datadog
- Infrastructure: CloudWatch, Stackdriver, or Prometheus
- Real user monitoring: Sentry for error tracking

## Performance Optimization

1. Enable Next.js Image Optimization
2. Configure CDN for static assets
3. Enable compression (gzip/brotli)
4. Cache static responses (31 days)
5. Use database connection pooling
6. Enable clustering for Node.js

## Security Checklist

- [ ] Use HTTPS/TLS in production
- [ ] Set secure HTTP headers
- [ ] Implement CORS policies
- [ ] Rate limit API endpoints
- [ ] Validate and sanitize inputs
- [ ] Use environment variables for secrets
- [ ] Implement authentication/authorization
- [ ] Enable DDoS protection
- [ ] Regular security audits
- [ ] Keep dependencies updated

## Rollback Procedure

```bash
# Vercel: Automatic rollback available in dashboard

# Docker: Revert to previous image
docker run -p 3000:3000 kv-cognition:previous

# Kubernetes: Rollback deployment
kubectl rollout undo deployment/kv-cognition

# ECS: Use previous task definition
aws ecs update-service --cluster production \
  --service kv-cognition \
  --task-definition kv-cognition:previous
```

## Database/API Integration

Replace simulated data with real API calls:

```typescript
// components/MetricsGrid.tsx
useEffect(() => {
  const fetchMetrics = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/metrics`
    )
    const data = await response.json()
    setMetrics(data)
  }
  
  const interval = setInterval(fetchMetrics, 3000)
  return () => clearInterval(interval)
}, [])
```

## Logs & Diagnostics

### View Application Logs
```bash
# Docker
docker logs <container-id>

# Kubernetes
kubectl logs deployment/kv-cognition

# Vercel
vercel logs kv-cognition
```

### Debug Mode
```bash
# Development with verbose logging
DEBUG=* npm run dev

# Production with detailed errors
NODE_ENV=production npm start
```
