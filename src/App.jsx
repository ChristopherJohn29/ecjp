import React, { useEffect, useState, Suspense, lazy } from 'react';
import Hero from './components/Hero.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SEOHead from './components/SEOHead.jsx';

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
import { seoMeta, buildCanonical } from './seo/seoMeta.js';

export default function App(){
  const [activeKey, setActiveKey] = useState('home');

  useEffect(() => {
    const mapHashToKey = (hash) => {
      switch(hash){
        case '#services': return 'services';
        case '#pricing': return 'pricing';
        case '#process': return 'process';
        case '#areas': return 'areas';
        case '#reviews': return 'reviews';
        case '#faq': return 'faq';
        case '#cta': return 'cta';
        case '#top': return 'home';
        case '#privacy': return 'privacy';
        case '#terms': return 'terms';
        default: return 'home';
      }
    };
    const setFromHash = () => setActiveKey(mapHashToKey(window.location.hash));
    setFromHash();
    window.addEventListener('hashchange', setFromHash);
    return () => window.removeEventListener('hashchange', setFromHash);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash === '#top') return;

    const targetId = hash.slice(1);
    let attempts = 0;
    const maxAttempts = 10;

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (!el) return false;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    };

    if (tryScroll()) return;

    const timer = window.setInterval(() => {
      attempts += 1;
      if (tryScroll() || attempts >= maxAttempts) {
        window.clearInterval(timer);
      }
    }, 150);

    return () => window.clearInterval(timer);
  }, [activeKey]);

  const meta = seoMeta[activeKey] || seoMeta.home;

  return (
    <>
      {/* Dynamic SEO per in-page section via hash */}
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
      <SiteHeader />
      <main id="main-content">
        {/* Render a dedicated page for privacy when hash is #privacy; otherwise render the single-page sections */}
        {activeKey === 'privacy' ? (
          <Suspense fallback={null}>
            <PrivacyPolicy />
            <SiteFooter />
          </Suspense>
        ) : activeKey === 'terms' ? (
          <Suspense fallback={null}>
            <TermsAndConditions />
            <SiteFooter />
          </Suspense>
        ) : (
          <>
            <Hero />
            {/* Below-the-fold content is lazy-loaded to reduce initial bundle/hydration work on mobile */}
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
        )}
      </main>
    </>
  );
}
