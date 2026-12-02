import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, FileText, Download, Check, X, Edit3, Clock, Package } from 'lucide-react';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';

interface QuotationData {
  ref: string;
  status: 'submitted' | 'under-review' | 'quoted' | 'accepted' | 'rejected';
  date: string;
  items: { name: string; sku: string; qty: number; unit: string; unitPrice: number }[];
  total: number;
}

const mockQuotation: QuotationData = {
  ref: 'JMC-Q123456',
  status: 'quoted',
  date: '2024-11-20',
  items: [
    { name: 'Supreme CPVC Pipe 25mm', sku: 'SUP-CPVC-25', qty: 60, unit: 'metre', unitPrice: 265 },
    { name: 'Supreme CPVC Elbow 25mm', sku: 'SUP-ELB-CPVC-25', qty: 100, unit: 'piece', unitPrice: 42 },
    { name: 'Jaquar Brass Ball Valve 25mm', sku: 'JAQ-BV-25', qty: 20, unit: 'piece', unitPrice: 295 },
  ],
  total: 22300,
};

export default function QuotationStatusPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const initialRef = searchParams.get('ref') || '';
  const [refInput, setRefInput] = useState(initialRef);
  const [quotation, setQuotation] = useState<QuotationData | null>(initialRef ? mockQuotation : null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (refInput.trim()) {
      setQuotation({ ...mockQuotation, ref: refInput.trim() });
      setSearched(true);
    }
  };

  const statusSteps = [
    { key: 'submitted', label: t('dealer.submitted'), icon: FileText },
    { key: 'under-review', label: t('dealer.underReview'), icon: Clock },
    { key: 'quoted', label: 'Quoted', icon: Package },
    { key: 'accepted', label: 'Accepted', icon: Check },
  ];
  const currentStepIndex = quotation ? statusSteps.findIndex((s) => s.key === quotation.status) : -1;

  return (
    <>
      <SEO title={`${t('nav.quotationStatus')} | JMC`} description="Check your quotation status." />
      <div className="container-page pt-4">
        <Breadcrumbs crumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.quotationStatus') }]} />
        <h1 className="font-heading font-bold text-3xl text-charcoal mb-2 text-center">{t('nav.quotationStatus')}</h1>
        <p className="text-charcoal/60 text-center mb-8">Enter your reference number to track your quotation</p>

        <form onSubmit={handleSearch} className="max-w-md mx-auto mb-8">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
              <input
                type="text"
                value={refInput}
                onChange={(e) => setRefInput(e.target.value)}
                placeholder="JMC-Q123456"
                className="input pl-9"
                aria-label="Reference number"
              />
            </div>
            <button type="submit" className="btn-primary">{t('common.search')}</button>
          </div>
        </form>

        {quotation && (
          <div className="max-w-3xl mx-auto space-y-6 animate-slide-up">
            {/* Status timeline */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-heading font-semibold text-lg">Ref: {quotation.ref}</h2>
                <span className="text-sm text-charcoal/50">{quotation.date}</span>
              </div>
              <div className="flex items-center justify-between mt-6 relative">
                <div className="absolute top-5 left-5 right-5 h-0.5 bg-charcoal/10" />
                <div className="absolute top-5 left-5 h-0.5 bg-primary transition-all" style={{ width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%` }} />
                {statusSteps.map((step, i) => {
                  const Icon = step.icon;
                  const done = i <= currentStepIndex;
                  return (
                    <div key={step.key} className="flex flex-col items-center gap-2 relative z-10">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center transition-colors ${done ? 'bg-primary text-white' : 'bg-surface text-charcoal/30'}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={`text-xs font-medium ${done ? 'text-charcoal' : 'text-charcoal/40'}`}>{step.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Line items */}
            <div className="card p-6">
              <h2 className="font-heading font-semibold text-lg mb-4">Line Items</h2>
              <table className="w-full text-sm">
                <thead className="text-left text-charcoal/50 border-b border-charcoal/10">
                  <tr>
                    <th className="pb-2">Product</th>
                    <th className="pb-2 text-center">Qty</th>
                    <th className="pb-2 text-right">Unit Price</th>
                    <th className="pb-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {quotation.items.map((item, i) => (
                    <tr key={i} className="border-b border-charcoal/5">
                      <td className="py-3">
                        <p className="font-medium text-charcoal">{item.name}</p>
                        <p className="text-xs text-charcoal/40">{item.sku}</p>
                      </td>
                      <td className="py-3 text-center">{item.qty} {item.unit}</td>
                      <td className="py-3 text-right">₹{item.unitPrice}</td>
                      <td className="py-3 text-right font-semibold">₹{item.qty * item.unitPrice}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} className="pt-3 text-right font-semibold">Total (excl. GST):</td>
                    <td className="pt-3 text-right font-heading font-bold text-lg text-primary">₹{quotation.total}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Actions */}
            <div className="card p-6 flex items-center justify-center gap-3 flex-wrap">
              <button className="btn-outline"><Download className="h-4 w-4" /> Download PDF</button>
              {quotation.status === 'quoted' && (
                <>
                  <button className="btn-primary"><Check className="h-4 w-4" /> Accept</button>
                  <button className="btn-secondary"><X className="h-4 w-4" /> Reject</button>
                  <button className="btn-ghost"><Edit3 className="h-4 w-4" /> Request Revision</button>
                </>
              )}
              <Link to="/quote" className="btn-ghost">{t('quote.title')}</Link>
            </div>
          </div>
        )}

        {searched && !quotation && (
          <div className="max-w-md mx-auto text-center py-12">
            <p className="text-charcoal/50">No quotation found with that reference number.</p>
          </div>
        )}
      </div>
    </>
  );
}
