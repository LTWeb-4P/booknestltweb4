import { useEffect } from 'react';
import faviconImage from 'figma:asset/6a620b9a9c6cfd5fbd7c942e05958d7ca7eea936.png';

export function Favicon() {
  useEffect(() => {
    // Update favicon with imported image
    let link = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    
    link.href = faviconImage;
  }, []);

  return null;
}