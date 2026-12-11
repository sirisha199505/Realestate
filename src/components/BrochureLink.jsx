import { Download } from 'lucide-react';

// Downloads the NIMZ City brochure (public/nimz-city-brochure.pdf).
export default function BrochureLink({ className = '', iconSize = 15, label = 'Download Brochure' }) {
  return (
    <a href="/nimz-city-brochure.pdf" download="NIMZ-City-Brochure-Abivya-Group.pdf"
      className={`inline-flex items-center justify-center gap-2 ${className}`}>
      <Download size={iconSize} /> {label}
    </a>
  );
}
