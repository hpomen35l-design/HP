import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToAnchor: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '') {
      // When hash is empty, scroll to the top of the page
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    } else {
      // When there is a hash, scroll to the element
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // scroll-padding-top in index.html will handle the offset for the sticky header
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  }, [hash]); // Depend only on hash changes

  return null;
};

export default ScrollToAnchor;
