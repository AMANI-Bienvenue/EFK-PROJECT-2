# Deployment Guide - EFK Learning

This guide covers deploying EFK Learning to various hosting platforms.

## Quick Start (5 minutes)

### Option 1: GitHub Pages (Free)
```bash
# 1. Push code to GitHub
git push origin main

# 2. Go to Settings > Pages
# 3. Select 'main' branch as source
# 4. Site published at: https://username.github.io/efk-learning

# Update base URL in index.html if needed
```

### Option 2: Netlify (Free)
```bash
# 1. Drag and drop your project folder to Netlify
# OR connect your GitHub repository
# 2. Build settings:
#    - Build command: (leave empty)
#    - Publish directory: . (root)
# 3. Deploy!
```

### Option 3: Vercel (Free)
```bash
# 1. Push code to GitHub
# 2. Visit vercel.com and import your repository
# 3. Click Deploy
# 4. Site live at: https://project-name.vercel.app
```

---

## Full Deployment Checklist

### Pre-Deployment
- [ ] Test all pages in production mode
- [ ] Check all links are working
- [ ] Verify forms submit correctly
- [ ] Test dark mode functionality
- [ ] Check mobile responsiveness
- [ ] Run accessibility audit (Wave, Lighthouse)
- [ ] Verify Service Worker registration
- [ ] Update Google Analytics ID
- [ ] Update manifest.json URLs
- [ ] Test offline functionality

### SEO & Meta Tags
- [ ] Update all meta descriptions
- [ ] Add Open Graph tags with images
- [ ] Update robots.txt for your domain
- [ ] Verify sitemap.xml is valid
- [ ] Submit to Google Search Console
- [ ] Submit to Bing Webmaster Tools

### Security
- [ ] Enable HTTPS (required for Service Worker)
- [ ] Set up Content Security Policy
- [ ] Add security headers
- [ ] Configure CORS properly
- [ ] Remove any debug code
- [ ] Validate no API keys are exposed

### Performance
- [ ] Minify CSS and JavaScript
- [ ] Optimize images
- [ ] Enable gzip compression
- [ ] Set up caching headers
- [ ] Test with Lighthouse
- [ ] Test with WebPageTest

### Monitoring
- [ ] Set up Google Analytics
- [ ] Monitor 404 errors
- [ ] Track user engagement
- [ ] Monitor page speed
- [ ] Set up error logging

---

## Platform-Specific Guides

### 1. GitHub Pages

```bash
# Install gh-pages package
npm install --save-dev gh-pages

# Update package.json
"homepage": "https://username.github.io/efk-learning",
"scripts": {
  "deploy": "gh-pages -d .",
  "predeploy": "npm run build"
}

# Deploy
npm run deploy
```

### 2. Netlify

**netlify.toml**
```toml
[build]
  command = ""
  publish = "."

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    Content-Security-Policy = "default-src 'self' fonts.googleapis.com fonts.gstatic.com; script-src 'self' 'unsafe-inline' www.googletagmanager.com; style-src 'self' 'unsafe-inline' fonts.googleapis.com;"
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "SAMEORIGIN"

[[headers]]
  for = "/js/sw.js"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

### 3. Vercel

**vercel.json**
```json
{
  "name": "EFK Learning",
  "description": "Interactive language learning platform",
  "public": true,
  "buildCommand": "",
  "outputDirectory": ".",
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    },
    {
      "handle": "filesystem"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "SAMEORIGIN"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

### 4. AWS S3 + CloudFront

```bash
# 1. Create S3 bucket
aws s3 mb s3://efk-learning --region us-east-1

# 2. Upload files
aws s3 sync . s3://efk-learning --delete

# 3. Set up CloudFront distribution
# - Origin: S3 bucket
# - Viewer protocol policy: Redirect HTTP to HTTPS
# - Compress objects automatically: Yes

# 4. Update Route 53 DNS
```

### 5. Docker Deployment

**Dockerfile**
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY . .

# Install http-server globally
RUN npm install -g http-server

EXPOSE 8080

CMD ["http-server", "-p", "8080", "--cors"]
```

```bash
# Build image
docker build -t efk-learning .

# Run container
docker run -p 8080:8080 efk-learning

# Push to Docker Hub
docker push username/efk-learning
```

### 6. Traditional Web Server (Apache/Nginx)

**Apache (.htaccess)**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ index.html [L]
</IfModule>
```

**Nginx (nginx.conf)**
```nginx
server {
  listen 80;
  server_name efklearning.com www.efklearning.com;

  root /var/www/efk-learning;
  index index.html;

  # Gzip compression
  gzip on;
  gzip_types text/plain text/css text/javascript application/json application/javascript;

  # Cache static files
  location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|otf)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }

  # Cache HTML for 1 day
  location ~* \.html$ {
    expires 1d;
    add_header Cache-Control "public, max-age=86400";
  }

  # Route to index.html for SPA
  location / {
    try_files $uri $uri/ /index.html;
  }

  # Security headers
  add_header X-Content-Type-Options "nosniff";
  add_header X-Frame-Options "SAMEORIGIN";
  add_header X-XSS-Protection "1; mode=block";
  add_header Referrer-Policy "strict-origin-when-cross-origin";
}
```

---

## Environment Configuration

### Google Analytics Setup
```html
<!-- In index.html (before closing body) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-YOUR-ID');
</script>
```

### Update manifest.json
```json
{
  "name": "EFK Learning",
  "start_url": "https://your-domain.com/",
  "scope": "https://your-domain.com/"
}
```

### Update robots.txt
```txt
User-agent: *
Allow: /
Sitemap: https://your-domain.com/sitemap.xml
```

---

## Performance Optimization

### Build Process
```bash
# Minify CSS
npm install -g cssnano
cssnano css/style.css -o css/style.min.css

# Minify JavaScript
npm install -g uglify-js
uglifyjs js/*.js -c -m -o js/bundle.min.js

# Compress images
npm install -g imagemin-cli
imagemin img/** --out-dir=img/compressed
```

### Lighthouse Score Targets
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

---

## Monitoring & Maintenance

### Health Checks
```bash
# Test homepage load
curl -I https://efklearning.com/

# Test Service Worker
curl -I https://efklearning.com/js/sw.js

# Test API response times
curl -w "@curl-format.txt" -o /dev/null https://efklearning.com/
```

### Uptime Monitoring
- Set up with UptimeRobot (free)
- Receive alerts on downtime
- Monitor response times

### Error Tracking
- Google Search Console for crawl errors
- Sentry for client-side errors
- Custom 404 page for missing files

### Analytics
- Monitor user engagement
- Track feature usage
- Analyze learning paths
- Identify problem areas

---

## Rollback Procedures

### Git-based Rollback
```bash
# Find previous deployment
git log --oneline

# Rollback to previous version
git revert <commit-hash>

# Or revert all changes
git reset --hard <commit-hash>
```

### Platform-Specific Rollback
- **GitHub Pages**: Revert commit and push
- **Netlify**: Use Deploy Preview or Rollback option
- **Vercel**: Use Previous Deployments feature
- **AWS**: Use CloudFront invalidation

---

## Troubleshooting

### Common Issues

**Service Worker not registering**
- Check HTTPS is enabled
- Verify sw.js is accessible
- Clear browser cache
- Check browser console

**Dark mode not saving**
- Verify localStorage is enabled
- Check browser privacy settings
- Clear site data and reload

**Forms not submitting**
- Check browser console for errors
- Verify JavaScript is enabled
- Test localStorage quota

**Images not loading**
- Check image paths
- Verify file permissions (755)
- Check CORS headers
- Use absolute URLs

---

## Post-Deployment

1. **Verify Functionality**
   - Test all pages
   - Check all forms
   - Verify API calls
   - Test mobile responsiveness

2. **SEO Indexing**
   - Submit sitemap to Google
   - Request URL inspection
   - Monitor Search Console
   - Check for crawl errors

3. **Monitor Performance**
   - Set up Google Analytics
   - Monitor Lighthouse scores
   - Track Core Web Vitals
   - Set up alerts

4. **Security Scan**
   - Run security audit
   - Check SSL certificate
   - Verify HTTPS redirect
   - Test for vulnerabilities

---

## Support & Resources

- **Documentation**: See README.md
- **Issues**: GitHub Issues
- **Discussion**: GitHub Discussions
- **Email**: support@efklearning.com

Good luck with your deployment! 🚀
