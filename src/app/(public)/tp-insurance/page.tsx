import type { Metadata } from 'next';
import TpInsuranceClient from '@/components/tp/TpInsuranceClient';

export const metadata: Metadata = {
  title: 'Instant Third-Party (TP) Insurance | Bike & Car Policy in 5 Mins',
  description:
    'Get official IRDAI-tariff Third-Party insurance for your two-wheeler or car via Tata AIG / IndusInd on WhatsApp in 5 minutes. Zero spam calls.',
  openGraph: {
    title: 'Instant Third-Party Insurance — Bike & Car in 5 Mins',
    description:
      'Same IRDAI government-fixed rates, zero telemarketer spam, instant Vahan update and official policy PDF on WhatsApp.',
  },
};

export default function TpInsurancePage() {
  return <TpInsuranceClient />;
}
