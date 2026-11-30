import type { Metadata } from 'next';
import NewCarAuditClient from '@/components/audit/NewCarAuditClient';

export const metadata: Metadata = {
  title: 'New Car Insurance Quote Audit | Compare Dealer Quote',
  description:
    'Check if your showroom car insurance quote is overpriced or missing RTI, Engine Secure, or Tyre Cover. Get a transparent Tata AIG / IndusInd breakup on WhatsApp.',
  openGraph: {
    title: 'Your Dealer Quoted ₹1,00,000+? Check the Real Math.',
    description:
      'Share your car model & RTO to get a line-by-line new car insurance quote audit in 10 minutes. Zero spam calls.',
  },
};

export default function NewCarAuditPage() {
  return <NewCarAuditClient />;
}
