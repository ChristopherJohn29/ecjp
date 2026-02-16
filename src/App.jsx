import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Hero from './components/Hero.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SEOHead from './components/SEOHead.jsx';
import BlogList from './components/BlogList.jsx';
import BlogPost from './components/BlogPost.jsx';
import NotFound from './components/NotFound.jsx';

// Lazy-load below-the-fold components to reduce initial JS bundle and JS work on first paint
const Services = lazy(() => import('./components/Services.jsx'));
const WhyUs = lazy(() => import('./components/WhyUs.jsx'));
const ServiceAreas = lazy(() => import('./components/ServiceAreas.jsx'));
const Pricing = lazy(() => import('./components/Pricing.jsx'));
const Process = lazy(() => import('./components/Process.jsx'));
const Testimonials = lazy(() => import('./components/Testimonials.jsx'));
const Faq = lazy(() => import('./components/Faq.jsx'));
const CtaBanner = lazy(() => import('./components/CtaBanner.jsx'));
const SiteFooter = lazy(() => import('./components/SiteFooter.jsx'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy.jsx'));
const TermsAndConditions = lazy(() => import('./components/TermsAndConditions.jsx'));
const ServiceDetail = lazy(() => import('./components/ServiceDetail.jsx'));
import { seoMeta, buildCanonical } from './seo/seoMeta.js';

const PATH_TO_KEY = {
  '/': 'home',
  '/why-us': 'why',
  '/services': 'services',
  '/pricing': 'pricing',
  '/process': 'process',
  '/areas': 'areas',
  '/reviews': 'reviews',
  '/faq': 'faq',
  '/cta': 'cta',
  '/privacy': 'privacy',
  '/terms': 'terms'
};

const HASH_TO_PATH = {
  '#why': '/why-us',
  '#services': '/services',
  '#pricing': '/pricing',
  '#process': '/process',
  '#areas': '/areas',
  '#reviews': '/reviews',
  '#faq': '/faq',
  '#cta': '/cta',
  '#privacy': '/privacy',
  '#terms': '/terms',
  '#top': '/',
  '#home': '/'
};

const SCROLL_TARGETS = {
  why: 'why',
  services: 'services',
  pricing: 'pricing',
  process: 'process',
  areas: 'areas',
  reviews: 'reviews',
  faq: 'faq',
  cta: 'cta'
};

export default function App(){
  const location = useLocation();
  const navigate = useNavigate();
  const normalizePath = (pathname = '/') => {
    const trimmed = pathname.replace(/\/+$/, '');
    return trimmed === '' ? '/' : trimmed;
  };
  const normalizedPath = normalizePath(location.pathname);
  const activeKey = Object.prototype.hasOwnProperty.call(PATH_TO_KEY, normalizedPath)
    ? PATH_TO_KEY[normalizedPath]
    : null;

  useEffect(() => {
    if (!location.hash) return;
    const nextPath = HASH_TO_PATH[location.hash];
    if (nextPath && nextPath !== normalizedPath) {
      navigate(nextPath, { replace: true });
    }
  }, [location.hash, navigate, normalizedPath]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    if (!activeKey) return undefined;

    if (activeKey === 'home' || activeKey === 'privacy' || activeKey === 'terms') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return undefined;
    }

    const targetId = SCROLL_TARGETS[activeKey];
    if (!targetId) return undefined;

    let attempts = 0;
    const maxAttempts = 10;

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (!el) return false;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    };

    if (tryScroll()) return undefined;

    const timer = window.setInterval(() => {
      attempts += 1;
      if (tryScroll() || attempts >= maxAttempts) {
        window.clearInterval(timer);
      }
    }, 150);

    return () => window.clearInterval(timer);
  }, [activeKey]);

  const SectionPage = ({ sectionKey }) => {
    const meta = seoMeta[sectionKey] || seoMeta.home;

    return (
      <>
        <SEOHead
          title={meta.title}
          description={meta.description}
          canonicalUrl={buildCanonical(meta.canonicalPath)}
          ogTitle={meta.ogTitle}
          ogDescription={meta.ogDescription}
          ogImage={meta.ogImage}
          ogUrl={buildCanonical(meta.canonicalPath)}
          twitterImage={meta.twitterImage}
        />
        <Hero />
        <Suspense fallback={null}>
          <Services />
          <WhyUs />
          <Process />
          <Pricing />
          <ServiceAreas />
          <Testimonials />
          <Faq />
          <CtaBanner />
          <SiteFooter />
        </Suspense>
      </>
    );
  };

  const PrivacyPage = () => (
    <>
      <SEOHead
        title={seoMeta.privacy.title}
        description={seoMeta.privacy.description}
        canonicalUrl={buildCanonical(seoMeta.privacy.canonicalPath)}
        ogTitle={seoMeta.privacy.ogTitle}
        ogDescription={seoMeta.privacy.ogDescription}
        ogImage={seoMeta.privacy.ogImage}
        ogUrl={buildCanonical(seoMeta.privacy.canonicalPath)}
        twitterImage={seoMeta.privacy.twitterImage}
      />
      <Suspense fallback={null}>
        <PrivacyPolicy />
        <SiteFooter />
      </Suspense>
    </>
  );

  const TermsPage = () => (
    <>
      <SEOHead
        title={seoMeta.terms.title}
        description={seoMeta.terms.description}
        canonicalUrl={buildCanonical(seoMeta.terms.canonicalPath)}
        ogTitle={seoMeta.terms.ogTitle}
        ogDescription={seoMeta.terms.ogDescription}
        ogImage={seoMeta.terms.ogImage}
        ogUrl={buildCanonical(seoMeta.terms.canonicalPath)}
        twitterImage={seoMeta.terms.twitterImage}
      />
      <Suspense fallback={null}>
        <TermsAndConditions />
        <SiteFooter />
      </Suspense>
    </>
  );

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<SectionPage sectionKey="home" />} />
          <Route path="/why-us" element={<SectionPage sectionKey="why" />} />
          <Route path="/services" element={<SectionPage sectionKey="services" />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/pricing" element={<SectionPage sectionKey="pricing" />} />
          <Route path="/process" element={<SectionPage sectionKey="process" />} />
          <Route path="/areas" element={<SectionPage sectionKey="areas" />} />
          <Route path="/reviews" element={<SectionPage sectionKey="reviews" />} />
          <Route path="/faq" element={<SectionPage sectionKey="faq" />} />
          <Route path="/cta" element={<SectionPage sectionKey="cta" />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
