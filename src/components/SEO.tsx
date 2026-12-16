import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
}

export function SEO({ title, description, canonical }: SEOProps) {
  const location = useLocation();

  useEffect(() => {
    // Set the document title
    document.title = `${title} | Injury Attorney Agency`;

    // Set the meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }

    // Set Open Graph tags dynamically if needed
    const setMetaTag = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (tag) {
        tag.setAttribute("content", content);
      } else {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        tag.setAttribute("content", content);
        document.head.appendChild(tag);
      }
    };

    setMetaTag("og:title", title);
    setMetaTag("og:description", description);
    // Router paths omit the Pages repository basename. Use the actual URL.
    const pageUrl = window.location.origin + window.location.pathname.replace(/\/+$/, "") + "/";
    setMetaTag("og:url", pageUrl);

    // Handle canonical URL
    const canonicalUrl = canonical || pageUrl;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (linkCanonical) {
      linkCanonical.setAttribute("href", canonicalUrl);
    } else {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      linkCanonical.setAttribute("href", canonicalUrl);
      document.head.appendChild(linkCanonical);
    }
  }, [title, description, canonical, location]);

  return null;
}
