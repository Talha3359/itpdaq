# ITPDAQ Deployment Checklist

## Pre-Deployment

- [ ] Review all code and remove any sensitive information
- [ ] Update environment variables in `.env.local`
- [ ] Generate a secure `SESSION_SECRET` (32+ characters)
- [ ] Test all features locally
- [ ] Run production build: `npm run build`
- [ ] Fix any build errors or warnings
- [ ] Test production build: `npm start`

## Security

- [ ] Ensure `SESSION_SECRET` is strong and unique
- [ ] Set `NODE_ENV=production` in production
- [ ] Enable HTTPS (required for secure cookies)
- [ ] Review CORS settings if needed
- [ ] Add rate limiting for API routes (optional)
- [ ] Review and update security headers

## SEO & Metadata

- [ ] Review meta tags in all pages
- [ ] Add `robots.txt` if needed
- [ ] Add `sitemap.xml` if desired
- [ ] Verify Open Graph tags
- [ ] Check page titles and descriptions

## Legal & Compliance

- [ ] Ensure disclaimers are visible on all relevant pages
- [ ] Review Privacy Policy
- [ ] Review Terms of Service
- [ ] Update Disclaimer page
- [ ] Add cookie consent banner (if collecting analytics)
- [ ] Verify compliance with financial regulations

## Content

- [ ] Add your own images to `public/images/`
- [ ] Update data in `data/` folder as needed
- [ ] Review all text content for accuracy
- [ ] Verify all links work correctly

## Testing

- [ ] Test all public pages
- [ ] Test authentication (signup, login, logout)
- [ ] Test dashboard functionality
- [ ] Test on mobile devices
- [ ] Test dark/light mode
- [ ] Test search functionality
- [ ] Verify all forms work
- [ ] Check responsive design on various screen sizes

## Performance

- [ ] Run Lighthouse audit
- [ ] Optimize images (use Next.js Image component)
- [ ] Check bundle size
- [ ] Enable compression
- [ ] Test page load times

## Deployment Platform

### Vercel (Recommended)

- [ ] Connect GitHub repository
- [ ] Configure environment variables
- [ ] Set Node.js version to 18+
- [ ] Deploy
- [ ] Test deployed site

### Other Platforms

- [ ] Configure build command: `npm run build`
- [ ] Configure start command: `npm start`
- [ ] Set Node.js version to 18+
- [ ] Add environment variables
- [ ] Configure custom domain (if applicable)

## Post-Deployment

- [ ] Test all features on live site
- [ ] Verify authentication works
- [ ] Check SSL certificate
- [ ] Monitor for errors
- [ ] Set up error tracking (optional)
- [ ] Set up analytics (optional)

## Important Reminders

⚠️ **Trading Platform Compliance**
- Ensure all legal disclaimers are visible
- Verify compliance with financial regulations
- Include proper risk disclosures
- Maintain security best practices

## Environment Variables Required

```env
SESSION_SECRET=your_secure_random_string_minimum_32_characters
NODE_ENV=production
```

## Support Checklist

- [ ] Document any custom changes
- [ ] Keep dependencies updated
- [ ] Monitor security advisories
- [ ] Back up database regularly (if using prod DB)

---

## Quick Deploy Commands

```bash
# Build for production
npm run build

# Start production server locally
npm start

# Deploy to Vercel
npx vercel

# Deploy to Vercel (production)
npx vercel --prod
```

## Troubleshooting

**Database Issues:**
- SQLite database is created automatically
- Check file permissions
- Ensure write access to project directory

**Build Errors:**
- Clear `.next` folder
- Delete `node_modules` and reinstall
- Check Node.js version

**Session Issues:**
- Verify `SESSION_SECRET` is set
- Check cookie settings for HTTPS
- Review session configuration

---

✅ **Ready to deploy when all items are checked!**
