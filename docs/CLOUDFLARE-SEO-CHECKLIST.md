# Cloudflare + Google Indexing Checklist

## ✅ Your Site Is Ready for Google

Your meta tags are correctly set to `index, follow` - Google **will** index your site.

## Critical Cloudflare Settings

### 1. **SSL/TLS Mode** (Must be "Full" or "Full (strict)")
In Cloudflare Dashboard:
- Go to **SSL/TLS** tab
- Set mode to: **Full (strict)** ✅
- This ensures HTTPS works properly (required for Google ranking)

### 2. **Always Use HTTPS**
- Go to **SSL/TLS → Edge Certificates**
- Enable **Always Use HTTPS** ✅
- Enable **Automatic HTTPS Rewrites** ✅

### 3. **Caching Settings**
- Go to **Caching → Configuration**
- Set **Browser Cache TTL** to: 4 hours (or higher)
- Enable **Crawler Hints** ✅ (helps Google crawl efficiently)

### 4. **Speed Settings for SEO**
- Go to **Speed → Optimization**
- Enable **Auto Minify**: Check all (HTML, CSS, JS) ✅
- Enable **Brotli** ✅
- Enable **Early Hints** ✅
- Enable **Rocket Loader** ⚠️ (optional - test first, can break some React sites)

### 5. **Page Rules** (Optional but Recommended)
Create a page rule for your sitemap:
- URL: `eastcoastjunkpros.com/sitemap.xml`
- Settings:
  - Cache Level: Cache Everything
  - Edge Cache TTL: 1 day

### 6. **Verify robots.txt is NOT Cached Aggressively**
- URL: `eastcoastjunkpros.com/robots.txt`
- Should update within 1 hour if you make changes
- Cache Level: Standard (not "Cache Everything")

## After Deployment - Verification Steps

### 1. Test HTTPS (Required!)
```
Visit: https://eastcoastjunkpros.com
```
- Should show 🔒 padlock in browser
- No mixed content warnings
- Certificate should be valid

### 2. Test robots.txt
```
Visit: https://eastcoastjunkpros.com/robots.txt
```
Should show:
```
User-agent: *
Allow: /
Sitemap: https://eastcoastjunkpros.com/sitemap.xml
```

### 3. Test sitemap.xml
```
Visit: https://eastcoastjunkpros.com/sitemap.xml
```
- Should load as XML (not 404)
- Should show all 11 URLs
- Dates should be 2026-01-23

### 4. Test Structured Data
```
https://validator.schema.org/
```
- Enter: https://eastcoastjunkpros.com
- Should show: ✅ ProfessionalService schema
- No errors

### 5. Test Mobile-Friendly
```
https://search.google.com/test/mobile-friendly
```
- Enter: https://eastcoastjunkpros.com
- Should show: ✅ Page is mobile-friendly

### 6. Check Google's View
```
View cached version: cache:eastcoastjunkpros.com
```
- Or use URL Inspection in Search Console
- Verify Google can see your content

## Google Search Console Setup (CRITICAL!)

### Step 1: Add Property
1. Go to https://search.google.com/search-console
2. Click **Add Property**
3. Enter: `https://eastcoastjunkpros.com`
4. Verify ownership (via DNS, HTML file, or meta tag)

### Step 2: Submit Sitemap
1. Click **Sitemaps** in left sidebar
2. Enter: `sitemap.xml`
3. Click **Submit**
4. Wait 1-2 days for Google to process

### Step 3: Request Indexing
1. Click **URL Inspection** in left sidebar
2. Enter each URL one by one:
   - `https://eastcoastjunkpros.com/`
   - `https://eastcoastjunkpros.com/services`
   - `https://eastcoastjunkpros.com/pricing`
   - `https://eastcoastjunkpros.com/areas`
3. Click **Request Indexing** for each
4. Limit: 10 URLs per day

## Cloudflare-Specific SEO Issues to Avoid

### ❌ DON'T Enable These:
- **I'm Under Attack Mode** - Blocks Googlebot
- **Challenge Passage** - Can slow down crawling
- **WAF Rules that block bots** - Make sure Googlebot is allowed

### ✅ DO Enable These:
- **Bot Fight Mode** (but whitelist verified bots)
- **Crawler Hints** (helps Google crawl efficiently)
- **HTTP/2** and **HTTP/3** (faster = better SEO)

## Monitoring After Launch

### Week 1:
- Check Search Console daily
- Look for Coverage errors
- Verify sitemap is processed

### Week 2-4:
- Monitor impressions (should increase)
- Check average position for target keywords
- Look for crawl errors

### Month 2+:
- Should see organic traffic start
- Track keyword rankings
- Monitor Core Web Vitals

## Expected Timeline

| Timeline | Expected Result |
|----------|----------------|
| 1-3 days | Sitemap recognized, robots.txt cached |
| 1 week | All URLs crawled and indexed |
| 2-4 weeks | Pages start appearing in search results |
| 4-8 weeks | Rankings improve for target keywords |
| 3-6 months | Consistent organic traffic growth |

## Troubleshooting

### "Site not showing in Google"
1. Check Search Console → Coverage → Excluded
2. Look for errors like:
   - Crawled - currently not indexed
   - Discovered - currently not indexed
3. Request indexing manually

### "Only homepage indexed"
- Normal for first week
- Submit sitemap to speed up
- Request indexing for important pages

### "SSL errors in Search Console"
- Verify Cloudflare SSL mode is "Full (strict)"
- Check for mixed content warnings
- Test with: https://www.whynopadlock.com/

### "Slow indexing"
- Pre-render your React app (see main SEO guide)
- Add more content to pages
- Build backlinks

## Cloudflare Analytics

Enable **Web Analytics** (free) to track:
- Page views
- Unique visitors
- Top pages
- Referral sources

This helps you see traffic before Google Search Console data arrives.

## Need Help?

Common Cloudflare + SEO questions:
- SSL issues? Check SSL/TLS mode
- Caching issues? Purge cache: **Caching → Purge Everything**
- Bot blocking? Check **Security → Bots**
- Slow site? Run **Speed → Test**

Your site is configured correctly for Google indexing! 🎉
