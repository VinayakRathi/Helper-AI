import { useEffect } from 'react';

// Redirect to the static landing page served from the project root
export default function LandingPage() {
  useEffect(() => {
    window.location.replace('/landing.html');
  }, []);
  return null;
}
