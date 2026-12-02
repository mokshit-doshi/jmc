import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, CheckCircle2, Building2 } from 'lucide-react';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function DealerInquiryPage() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '', contactPerson: '', mobile: '', email: '',
    gstin: '', address: '', businessType: '', expectedVolume: '',
  });

  const errors: Record<string, string> = {};
  if (!formData.businessName) errors.businessName = 'Required';
  if (!formData.contactPerson) errors.contactPerson = 'Required';
  if (!formData.mobile || !/^[6-9]\d{9}$/.test(formData.mobile)) errors.mobile = 'Valid 10-digit mobile required';
  if (!formData.businessType) errors.businessType = 'Select a type';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <>
      <SEO title={`${t('nav.dealerInquiry')} | JMC`} description="Partner with JMC for wholesale and dealership opportunities." />
      <div className="container-page pt-4">
        <Breadcrumbs crumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.dealerInquiry') }]} />
        <div className="text-center mb-8">
          <h1 className="font-heading font-bold text-3xl text-charcoal mb-2">{t('dealer.title')}</h1>
          <p className="text-charcoal/60">{t('dealer.subtitle')}</p>
        </div>
      </div>

      <div className="container-page pb-12 max-w-2xl">
        {submitted ? (
          <div className="card p-8 text-center animate-slide-up">
            <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
            <h2 className="font-heading font-bold text-xl mb-2">Application Submitted!</h2>
            <p className="text-sm text-charcoal/60 mb-4">Your application is now <strong>{t('dealer.underReview')}</strong>. We'll contact you within 3-5 business days.</p>
            <div className="inline-flex items-center gap-2 bg-warning/10 text-warning px-4 py-2 rounded-lg text-sm font-medium">
              {t('dealer.status')}: {t('dealer.submitted')}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">{t('dealer.businessName')} *</label>
                <input className="input" value={formData.businessName} onChange={(e) => setFormData({ ...formData, businessName: e.target.value })} />
                {errors.businessName && <p className="text-xs text-error mt-1">{errors.businessName}</p>}
              </div>
              <div>
                <label className="label">{t('dealer.contactPerson')} *</label>
                <input className="input" value={formData.contactPerson} onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })} />
                {errors.contactPerson && <p className="text-xs text-error mt-1">{errors.contactPerson}</p>}
              </div>
              <div>
                <label className="label">{t('dealer.mobile')} *</label>
                <input className="input" maxLength={10} value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} placeholder="98765 43210" />
                {errors.mobile && <p className="text-xs text-error mt-1">{errors.mobile}</p>}
              </div>
              <div>
                <label className="label">{t('dealer.email')}</label>
                <input type="email" className="input" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label className="label">{t('dealer.gstin')}</label>
                <input className="input uppercase" maxLength={15} value={formData.gstin} onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })} placeholder="24ABCDE1234F1Z5" />
              </div>
              <div>
                <label className="label">{t('dealer.businessType')} *</label>
                <select className="input" value={formData.businessType} onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}>
                  <option value="">Select type</option>
                  <option value="dealer">{t('dealer.dealer')}</option>
                  <option value="distributor">{t('dealer.distributor')}</option>
                  <option value="contractor">{t('dealer.contractor')}</option>
                  <option value="builder">{t('dealer.builder')}</option>
                  <option value="other">{t('dealer.other')}</option>
                </select>
                {errors.businessType && <p className="text-xs text-error mt-1">{errors.businessType}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="label">{t('dealer.address')}</label>
                <textarea className="input" rows={2} value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
              </div>
              <div>
                <label className="label">{t('dealer.expectedVolume')}</label>
                <input className="input" value={formData.expectedVolume} onChange={(e) => setFormData({ ...formData, expectedVolume: e.target.value })} placeholder="e.g. 5 lakh / month" />
              </div>
              <div>
                <label className="label">{t('dealer.uploadDocs')}</label>
                <label className="input flex items-center gap-2 cursor-pointer text-charcoal/50">
                  <Upload className="h-4 w-4" /> Choose files
                  <input type="file" multiple accept=".pdf,.jpg,.png" className="hidden" />
                </label>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-charcoal/5">
              <div className="flex items-center gap-2 text-sm text-charcoal/50">
                <Building2 className="h-4 w-4 text-primary" /> Approved dealers get wholesale pricing & credit terms
              </div>
              <button type="submit" className="btn-primary">{t('dealer.submit')}</button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
