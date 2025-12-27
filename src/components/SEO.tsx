import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  structuredData?: object;
}

/**
 * SEO component for managing document head meta tags
 * Uses native DOM APIs for React compatibility
 */
export const SEO = ({
  title,
  description,
  keywords,
  ogImage = '/og-image.png',
  ogType = 'website',
  canonicalUrl,
  noIndex = false,
  structuredData,
}: SEOProps) => {
  useEffect(() => {
    // Set document title
    if (title) {
      document.title = `${title} | Genesis One`;
    }

    // Helper to set or create meta tags
    const setMetaTag = (name: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    // Set meta description
    if (description) {
      setMetaTag('description', description);
      setMetaTag('og:description', description, true);
      setMetaTag('twitter:description', description);
    }

    // Set keywords
    if (keywords) {
      setMetaTag('keywords', keywords);
    }

    // Set Open Graph tags
    if (title) {
      setMetaTag('og:title', title, true);
      setMetaTag('twitter:title', title);
    }

    setMetaTag('og:image', ogImage, true);
    setMetaTag('twitter:image', ogImage);
    setMetaTag('og:type', ogType, true);

    // Set canonical URL
    if (canonicalUrl) {
      setMetaTag('og:url', canonicalUrl, true);
      
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;
    }

    // Set robots meta
    if (noIndex) {
      setMetaTag('robots', 'noindex, nofollow');
    }

    // Add structured data
    if (structuredData) {
      let script = document.querySelector('#structured-data') as HTMLScriptElement;
      if (!script) {
        script = document.createElement('script');
        script.id = 'structured-data';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }

    // Cleanup function
    return () => {
      // Remove structured data on unmount
      const script = document.querySelector('#structured-data');
      if (script && structuredData) {
        script.remove();
      }
    };
  }, [title, description, keywords, ogImage, ogType, canonicalUrl, noIndex, structuredData]);

  return null;
};

// Common structured data templates
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Genesis One",
  "alternateName": "רֵאשִׁית אֶחָד",
  "url": "https://genesis-one.io",
  "logo": "https://genesis-one.io/pwa-512x512.png",
  "description": "Fair-launch Proof-of-Work Layer-1 blockchain. No pre-mine. No admin keys. No lies.",
  "sameAs": [
    "https://x.com/Genesis1io",
    "https://github.com/genesis-one",
    "https://t.me/genesisone"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "hello@genesis-one.io",
    "contactType": "customer service"
  }
};

export const blockchainSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Genesis One Blockchain",
  "applicationCategory": "Cryptocurrency",
  "operatingSystem": "Cross-platform",
  "description": "Fair-launch Proof-of-Work Layer-1 blockchain with 21 million GEN1 total supply via block rewards only.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "author": {
    "@type": "Organization",
    "name": "Genesis One"
  }
};

export const webPageSchema = (title: string, description: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": title,
  "description": description,
  "url": url,
  "isPartOf": {
    "@type": "WebSite",
    "name": "Genesis One",
    "url": "https://genesis-one.io"
  }
});
