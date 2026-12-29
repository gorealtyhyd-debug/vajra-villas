#!/usr/bin/env node
/**
 * Hostinger Static Distribution Packager for Siaa by Yula (siaabyyula.com)
 * 
 * Assembles the production-ready `dist/` folder directly from the Next.js build:
 *   - dist/index.html (Prerendered HTML)
 *   - dist/404.html (Custom 404 page)
 *   - dist/.htaccess (Apache/LiteSpeed routing, HTTPS redirect, caching, security headers)
 *   - dist/sitemap.xml
 *   - dist/robots.txt
 *   - dist/manifest.webmanifest
 *   - dist/llms.txt
 *   - dist/assets/images/** (all villa elevations, clubhouse renders, floor plans)
 *   - dist/_next/static/** (all bundled CSS & JS)
 */

import { existsSync, rmSync, mkdirSync, cpSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const APP_SERVER = join('.next', 'server', 'app');

function main() {
  console.log('📦 Assembling Hostinger static deployment package in dist/ ...');

  if (!existsSync(APP_SERVER)) {
    console.error('❌ Build directory .next/server/app does not exist. Please run `next build` first!');
    process.exit(1);
  }

  // 1. Clean & recreate dist/
  if (existsSync(DIST)) {
    rmSync(DIST, { recursive: true, force: true });
  }
  mkdirSync(DIST, { recursive: true });

  // 2. Copy index.html
  const indexPath = join(APP_SERVER, 'index.html');
  if (existsSync(indexPath)) {
    copyFileSync(indexPath, join(DIST, 'index.html'));
    console.log('  ✓ dist/index.html');
  }

  // 3. Copy 404.html
  const notFoundPath = join(APP_SERVER, '_not-found.html');
  if (existsSync(notFoundPath)) {
    copyFileSync(notFoundPath, join(DIST, '404.html'));
    console.log('  ✓ dist/404.html');
  } else if (existsSync(indexPath)) {
    copyFileSync(indexPath, join(DIST, '404.html'));
  }

  // 4. Copy sitemap.xml
  const sitemapPath = join(APP_SERVER, 'sitemap.xml.body');
  if (existsSync(sitemapPath)) {
    copyFileSync(sitemapPath, join(DIST, 'sitemap.xml'));
    console.log('  ✓ dist/sitemap.xml');
  }

  // 5. Copy robots.txt
  const robotsPath = join(APP_SERVER, 'robots.txt.body');
  if (existsSync(robotsPath)) {
    copyFileSync(robotsPath, join(DIST, 'robots.txt'));
    console.log('  ✓ dist/robots.txt');
  }

  // 6. Copy manifest.webmanifest
  const manifestPath = join(APP_SERVER, 'manifest.webmanifest.body');
  if (existsSync(manifestPath)) {
    copyFileSync(manifestPath, join(DIST, 'manifest.webmanifest'));
    console.log('  ✓ dist/manifest.webmanifest');
  }

  // 7. Copy public assets (images, plans, llms.txt)
  if (existsSync('public/assets')) {
    cpSync('public/assets', join(DIST, 'assets'), { recursive: true });
    console.log('  ✓ dist/assets/images/**');
  }

  if (existsSync('public/llms.txt')) {
    copyFileSync('public/llms.txt', join(DIST, 'llms.txt'));
    console.log('  ✓ dist/llms.txt');
  }

  // 8. Copy .htaccess configuration for Hostinger (Apache/LiteSpeed)
  if (existsSync('.htaccess')) {
    copyFileSync('.htaccess', join(DIST, '.htaccess'));
    console.log('  ✓ dist/.htaccess');
  }

  // 9. Copy Next.js static JS/CSS assets
  if (existsSync(join('.next', 'static'))) {
    const nextStaticTarget = join(DIST, '_next', 'static');
    mkdirSync(nextStaticTarget, { recursive: true });
    cpSync(join('.next', 'static'), nextStaticTarget, { recursive: true });
    console.log('  ✓ dist/_next/static/** (CSS, JavaScript, Fonts)');
  }

  console.log('\n🎉 SUCCESS! Your Hostinger distribution is ready in: /dist\n');
  console.log('📋 How to deploy on Hostinger:');
  console.log('  1. Open Hostinger hPanel -> File Manager (or connect via FileZilla FTP)');
  console.log('  2. Navigate to your domain directory: public_html/');
  console.log('  3. Upload all files and folders FROM INSIDE the "dist/" folder into public_html/');
  console.log('     (Ensure .htaccess is uploaded; make sure hidden dotfiles are visible in Hostinger File Manager)');
}

main();
