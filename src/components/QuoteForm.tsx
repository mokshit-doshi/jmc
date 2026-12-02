import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Upload, Plus, Trash2, CheckCircle2, FileText } from 'lucide-react';
import { useQuoteStore } from '@/store';
import type { Product } from '@/types';

interface QuoteFormProps {
  prefillProduct?: Product;
  onSuccess?: (ref: string) => void;
}

export default function QuoteForm({ prefillProduct, onSuccess }: QuoteFormProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const quoteItems = useQuoteStore((s) => s.items);
  const clearQuote = useQuoteStore((s) => s.clear);
  const [submitted, setSubmitted] = useState(false);
  const [refNo, setRefNo] = useState('');
  const [manualItems, setManualItems] = useState<{ name: string; qty: string }[]>([]);
  const [formData, setFormData] = useState({
    projectName: '',
    projectLocation: '',
    deliveryDate: '',
    instructions: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    gstin: '',
  });

  const allItems = [
    ...quoteItems.map((i) => ({ name: i.name, qty: String(i.quantity) })),
    ...manualItems,
  ];

  const addManualItem = () => setManualItems([...manualItems, { name: '', qty: '1' }]);
  const updateManualItem = (i: number, field: 'name' | 'qty', value: string) =>
    setManualItems(manualItems.map((item, idx) => (idx === i ? { ...item, [field]: value } : item)));
  const removeManualItem = (i: number) => setManualItems(manualItems.filter((_, idx) => idx !== i));

  const errors: Record<string, string> = {};
  if (!formData.contactName) errors.contactName = 'Required';
  if (!formData.contactPhone || !/^[6-9]\d{9}$/.test(formData.contactPhone.replace(/\D/g, '')))
    errors.contactPhone = 'Enter a valid 10-digit mobile number';
  if (formData.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail))
    errors.contactEmail = 'Enter a valid email';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) return;
    const ref = `JMC-Q${Date.now().toString().slice(-6)}`;
    setRefNo(ref);
    setSubmitted(true);
    clearQuote();
    if (onSuccess) onSuccess(ref);
  };

  if (submitted) {
    return (
      <div className="card p-8 text-center max-w-lg mx-auto animate-slide-up">
        <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
        <h2 className="font-heading font-bold text-xl text-charcoal mb-2">{t('quote.success')}</h2>
        <p className="text-sm text-charcoal/60 mb-4">{t('quote.referenceNo')}:</p>
        <p className="font-heading font-bold text-2xl text-primary mb-6">{refNo}</p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button onClick={() => navigate(`/quotation-status?ref=${refNo}`)} className="btn-primary">
            {t('quote.trackQuote')}
          </button>
          <button onClick={() => navigate('/products')} className="btn-outline">
            {t('common.continueShopping')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Items from quote basket */}
      {(quoteItems.length > 0 || prefillProduct) && (
        <div className="card p-5">
          <h3 className="font-heading font-semibold text-charcoal mb-3">{t('quote.quoteBasket')} ({allItems.length} {t('quote.items')})</h3>
          {prefillProduct && (
            <div className="flex items-center gap-3 py-2 border-b border-charcoal/5 text-sm">
              <img src={prefillProduct.image} alt={prefillProduct.name} className="h-10 w-10 rounded object-cover" />
              <span className="flex-1">{prefillProduct.name}</span>
              <span className="text-charcoal/50">{prefillProduct.moq} {prefillProduct.unitOfSale}</span>
            </div>
          )}
          {quoteItems.map((item) => (
            <div key={item.productId} className="flex items-center gap-3 py-2 border-b border-charcoal/5 text-sm">
              <img src={item.image} alt={item.name} className="h-10 w-10 rounded object-cover" />
              <span className="flex-1">{item.name}</span>
              <span className="text-charcoal/50">{item.quantity} {item.unitOfSale}</span>
            </div>
          ))}
        </div>
      )}

      {/* Manual items */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-heading font-semibold text-charcoal">{t('quote.addManually')}</h3>
          <button type="button" onClick={addManualItem} className="btn-outline py-1.5 px-3 text-xs">
            <Plus className="h-3.5 w-3.5" /> {t('quote.addProduct')}
          </button>
        </div>
        {manualItems.length === 0 ? (
          <p className="text-sm text-charcoal/40 py-2 text-center">No manually added items. Use the button above to add products by name.</p>
        ) : (
          <div className="space-y-2">
            {manualItems.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder={t('quote.product')}
                  value={item.name}
                  onChange={(e) => updateManualItem(i, 'name', e.target.value)}
                  className="input flex-1"
                />
                <input
                  type="number"
                  placeholder={t('quote.qty')}
                  value={item.qty}
                  onChange={(e) => updateManualItem(i, 'qty', e.target.value)}
                  className="input w-20"
                  min={1}
                />
                <button type="button" onClick={() => removeManualItem(i)} className="p-2 text-error hover:bg-error/10 rounded-lg" aria-label={t('common.remove')}>
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Project details */}
      <div className="card p-5">
        <h3 className="font-heading font-semibold text-charcoal mb-4">Project Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">{t('quote.projectName')}</label>
            <input className="input" value={formData.projectName} onChange={(e) => setFormData({ ...formData, projectName: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('quote.projectLocation')}</label>
            <input className="input" value={formData.projectLocation} onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('quote.deliveryDate')}</label>
            <input type="date" className="input" value={formData.deliveryDate} onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })} />
          </div>
          <div>
            <label className="label">{t('quote.uploadBoq')}</label>
            <label className="input flex items-center gap-2 cursor-pointer text-charcoal/50">
              <Upload className="h-4 w-4" /> Choose file (PDF/Excel)
              <input type="file" accept=".pdf,.xlsx,.xls" className="hidden" />
            </label>
          </div>
          <div className="sm:col-span-2">
            <label className="label">{t('quote.instructions')}</label>
            <textarea className="input min-h-20" rows={3} value={formData.instructions} onChange={(e) => setFormData({ ...formData, instructions: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Contact details */}
      <div className="card p-5">
        <h3 className="font-heading font-semibold text-charcoal mb-4">Contact Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">{t('quote.contactName')} *</label>
            <input className="input" value={formData.contactName} onChange={(e) => setFormData({ ...formData, contactName: e.target.value })} />
            {errors.contactName && <p className="text-xs text-error mt-1">{errors.contactName}</p>}
          </div>
          <div>
            <label className="label">{t('quote.contactPhone')} *</label>
            <input className="input" maxLength={10} value={formData.contactPhone} onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })} placeholder="98765 43210" />
            {errors.contactPhone && <p className="text-xs text-error mt-1">{errors.contactPhone}</p>}
          </div>
          <div>
            <label className="label">{t('quote.contactEmail')}</label>
            <input type="email" className="input" value={formData.contactEmail} onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })} />
            {errors.contactEmail && <p className="text-xs text-error mt-1">{errors.contactEmail}</p>}
          </div>
          <div>
            <label className="label">{t('quote.gstin')}</label>
            <input className="input uppercase" maxLength={15} value={formData.gstin} onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })} placeholder="24ABCDE1234F1Z5" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <button type="button" onClick={() => navigate(-1)} className="btn-ghost">{t('common.cancel')}</button>
        <button type="submit" className="btn-primary">
          <FileText className="h-4 w-4" /> {t('quote.submitQuote')}
        </button>
      </div>
    </form>
  );
}
