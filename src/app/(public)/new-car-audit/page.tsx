import type { Metadata } from 'next';
import NewCarAuditClient from '@/components/audit/NewCarAuditClient';

export const metadata: Metadata = {
  title: 'New Car Insurance Quote Audit | XEV 9S, XUV 7XO & SUVs',
  description:
    'Check if your showroom car insurance quote is overpriced or missing RTI, Engine Secure, or Battery Cover. Get a transparent Tata AIG / IndusInd breakup on WhatsApp.',
  openGraph: {
    title: 'Buying an XEV 9S or XUV 7XO? Check the Real Math.',
    description:
      'Share your car model & RTO to get a line-by-line new car insurance quote audit in 10 minutes. Zero spam calls.',
  },
};

export default function NewCarAuditPage() {
  return <NewCarAuditClient />;
}
