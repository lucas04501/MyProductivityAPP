# LENS - Deployment & Production Guide

## Production Deployment Checklist

Before deploying, ensure:

- [ ] All tests passing
- [ ] No console errors
- [ ] Environment variables configured
- [ ] Build completes successfully: `npm run build`
- [ ] Lighthouse score verified
- [ ] Mobile responsiveness tested
- [ ] Analytics configured (if applicable)
- [ ] Error tracking setup
- [ ] Performance monitors active

## Deployment Options

### 1. Vercel (Recommended - Zero Config)

**Advantages:**
- Automatic deployments from git
- Built-in edge functions
- 99.99% uptime SLA
- Free tier available

**Setup:**

```bash
# 1. Push to GitHub
git add .
git commit -m "Ready for production"
git push origin main

# 2. Create Vercel account
# Go to https://vercel.com

# 3. Import project
# Select your GitHub repository
# Vercel auto-deploys on push

# 4. Configure environment variables
# In Vercel dashboard: Settings > Environment Variables
NEXT_PUBLIC_API_URL=https://api.yourapp.com
```

**Automatic Deployments:**
```
main branch push → Automatic production deploy
develop branch push → Automatic preview deploy
Pull requests → Automatic preview deploys
```

### 2. Docker Deployment

**Dockerfile:**
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Build application
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Install production dependencies only
COPY package*.json ./
RUN npm ci --only=production

# Copy built app from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.js ./

# Set environment
ENV NODE_ENV=production
ENV PORT=3000

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start application
CMD ["npm", "start"]
```

**Build & Run:**
```bash
# Build Docker image
docker build -t lens:1.0 .

# Run container
docker run -p 3000:3000 -e NODE_ENV=production lens:1.0

# Push to registry
docker tag lens:1.0 yourregistry/lens:1.0
docker push yourregistry/lens:1.0
```

### 3. AWS Deployment

**Option A: Amplify**
```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize project
amplify init

# Deploy
amplify publish
```

**Option B: EC2 + PM2**
```bash
# SSH into server
ssh ec2-user@your-instance.amazonaws.com

# Clone repository
git clone https://github.com/yourname/lens.git
cd lens

# Install dependencies
npm install --production

# Build application
npm run build

# Install PM2
npm install -g pm2

# Start with PM2
pm2 start "npm start" --name "lens"
pm2 save
pm2 startup
```

**Option C: Lambda + Serverless**
```javascript
// serverless.yml
service: lens-app

provider:
  name: aws
  runtime: nodejs18.x
  region: us-east-1

functions:
  next:
    handler: handler.default
    events:
      - httpApi: '*'

plugins:
  - serverless-next.js
```

### 4. Firebase/Google Cloud

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize
firebase init

# Deploy
firebase deploy
```

## Environment Variables

**Production Variables (.env.production):**
```bash
NEXT_PUBLIC_API_URL=https://api.yourapp.com
NEXT_PUBLIC_ENV=production
DATABASE_URL=your-production-db-url
API_SECRET_KEY=your-secret-key
STRIPE_PUBLIC_KEY=pk_live_xxxxx
```

**Development Variables (.env.development.local):**
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_ENV=development
DATABASE_URL=mongodb://localhost:27017/lens
```

## Performance Optimization

### 1. Build Analysis

```bash
# Analyze bundle size
npm install --save-dev @next/bundle-analyzer

# .next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer({})

# Run analysis
ANALYZE=true npm run build
```

### 2. Caching Strategy

```javascript
// next.config.js
const nextConfig = {
  headers: async () => {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=10, stale-while-revalidate=59',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

### 3. Database Optimization

For production, connect to a real database:

```javascript
// lib/db.js
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define MONGODB_URI environment variable');
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
      return mongoose;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;
```

## Monitoring & Error Tracking

### 1. Sentry Integration

```bash
npm install @sentry/nextjs

# Add to next.config.js
const withSentry = require('@sentry/nextjs').withSentry;

module.exports = withSentry({
  // ... other config
}, {
  org: "your-org",
  project: "lens",
  authToken: process.env.SENTRY_AUTH_TOKEN,
});
```

### 2. Logging

```javascript
// lib/logger.js
export const logger = {
  info: (message, data) => console.log(`[INFO] ${message}`, data),
  error: (message, error) => console.error(`[ERROR] ${message}`, error),
  warn: (message, data) => console.warn(`[WARN] ${message}`, data),
};
```

### 3. Analytics

```bash
# Google Analytics
npm install next-gtag

# Add to app layout
import { GA_TRACKING_ID } from '@/utils/gtag'
import { GoogleAnalytics } from 'next-gtag'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <GoogleAnalytics trackPageViews />
        {children}
      </body>
    </html>
  )
}
```

## SSL/HTTPS Configuration

### Automatic (Vercel/AWS/GCP)
- SSL certificates automatically provisioned
- Auto-renewal handled

### Manual SSL (Self-hosted)
```bash
# Using Let's Encrypt
curl https://get.acme.sh | sh -s email=you@example.com

# Generate certificate
acme.sh --issue -d yourapp.com -w /var/www/html

# Configure nginx
server {
  listen 443 ssl http2;
  ssl_certificate /path/to/cert.pem;
  ssl_certificate_key /path/to/key.pem;
  
  location / {
    proxy_pass http://localhost:3000;
  }
}
```

## Database Backup Strategy

```bash
# MongoDB backup
mongodump --uri mongodb+srv://user:pass@cluster.mongodb.net/lens \
  --out ./backups/$(date +%Y-%m-%d)

# Schedule with cron
0 2 * * * /bin/bash /scripts/backup-db.sh
```

## Scaling Strategies

### 1. Caching Layer
```bash
# Add Redis for caching
npm install redis

# Use in API routes
const redis = require('redis');
const client = redis.createClient();

export default async function handler(req, res) {
  const cached = await client.get('key');
  if (cached) return res.json(JSON.parse(cached));
  
  // Fetch and cache
  const data = await fetchData();
  await client.setex('key', 3600, JSON.stringify(data));
  res.json(data);
}
```

### 2. Database Indexing
```javascript
// Mongoose schema
const userSchema = new Schema({
  email: { type: String, index: true },
  username: { type: String, index: true },
  createdAt: { type: Date, index: true },
});
```

### 3. CDN Configuration
```javascript
// next.config.js
const nextConfig = {
  images: {
    domains: ['cdn.example.com'],
    formats: ['image/webp', 'image/avif'],
  },
}
```

## Rollback Strategy

```bash
# Git rollback
git revert <commit-hash>
git push origin main

# Docker rollback
docker run -p 3000:3000 lens:previous-version

# Vercel rollback
# In Vercel dashboard:
# Deployments → Select previous version → Redeploy
```

## Cost Optimization

| Service | Free Tier | Notes |
|---------|-----------|-------|
| Vercel | 100 GB bandwidth | Pro: $20/month |
| GitHub | Unlimited public | Private included |
| MongoDB Atlas | 512 MB | Shared cluster |
| AWS | 12 months free tier | EC2, RDS, S3 |
| Firebase | 1 GB storage | Real-time DB |

## Security Hardening

```javascript
// next.config.js
const nextConfig = {
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ],
}
```

## Troubleshooting

### High Memory Usage
```bash
# Monitor
node --max-old-space-size=4096 npm start

# Optimize
npm prune --production
npm ci --only=production
```

### Slow Build Times
```bash
# Clear cache
rm -rf .next
npm run build

# Use SWC instead of Babel
# Already default in Next.js 12+
```

### Database Connection Issues
```javascript
// Add connection pooling
const options = {
  poolSize: 10,
  maxIdleTimeMS: 45000,
};
```

## Post-Deployment

1. ✅ Verify all routes working
2. ✅ Test user flows
3. ✅ Monitor error logs
4. ✅ Check performance metrics
5. ✅ Confirm backups running

## Production Monitoring URLs

- **Vercel:** https://vercel.com/dashboard
- **AWS CloudWatch:** https://console.aws.amazon.com/cloudwatch
- **Sentry:** https://sentry.io/
- **New Relic:** https://newrelic.com/
- **Datadog:** https://www.datadoghq.com/

---

**Deployment completed! Monitor your application and iterate based on user feedback.**

