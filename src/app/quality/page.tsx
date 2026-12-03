import { permanentRedirect } from 'next/navigation';

// The former Quality page is now "Standards & guidelines" (with the quality
// policy and test equipment). The old URL keeps working.
export default function QualityPage() {
  permanentRedirect('/standards');
}
