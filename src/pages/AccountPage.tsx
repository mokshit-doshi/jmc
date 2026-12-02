import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  User, ShoppingBag, FileText, Heart, MapPin, Building2, Receipt,
  RefreshCw, LogOut, CheckCircle2, Clock, Package, Lock, Mail, Phone, KeyRound,
} from 'lucide-react';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';

type Tab = 'dashboard' | 'orders' | 'quotations' | 'wishlist' | 'addresses' | 'business' | 'invoices' | 'returns';

export default function AccountPage() {
  const { t } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mode, setMode] = useState<'login' | 'register' | 'otp' | 'reset'>('login');
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  if (!isLoggedIn) {
    return (
      <>
        <SEO title={`${t('nav.account')} | JMC`} description="Login or register to your JMC account." />
        <div className="container-page pt-4 max-w-md">
          <Breadcrumbs crumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.account') }]} />
          <div className="card p-6 mt-4">
            <h1 className="font-heading font-bold text-2xl text-charcoal mb-1 text-center">
              {mode === 'register' ? t('account.createAccount') : mode === 'reset' ? 'Reset Password' : t('account.welcome')}
            </h1>
            <p className="text-sm text-charcoal/50 text-center mb-6">
              {mode === 'register' ? 'Create an account to track quotes and orders' : mode === 'reset' ? 'Enter your email to reset password' : 'Sign in to your account'}
            </p>

            {mode === 'otp' ? (
              <div className="space-y-4">
                <div>
                  <label className="label">{t('account.otp')}</label>
                  <input className="input text-center tracking-widest" maxLength={6} placeholder="------" />
                </div>
                <button onClick={() => setIsLoggedIn(true)} className="btn-primary w-full">{t('account.verifyOtp')}</button>
                <button onClick={() => setMode('login')} className="btn-ghost w-full text-sm">{t('common.cancel')}</button>
              </div>
            ) : mode === 'reset' ? (
              <div className="space-y-4">
                <div>
                  <label className="label">{t('account.emailOrMobile')}</label>
                  <input className="input" placeholder="Email or mobile" />
                </div>
                <button onClick={() => setMode('login')} className="btn-primary w-full">Send Reset Link</button>
                <button onClick={() => setMode('login')} className="btn-ghost w-full text-sm">Back to login</button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="label">{t('account.emailOrMobile')}</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
                    <input className="input pl-9" placeholder="Email or mobile number" />
                  </div>
                </div>
                <div>
                  <label className="label">{t('account.password')}</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
                    <input type="password" className="input pl-9" placeholder="Password" />
                  </div>
                </div>
                <button onClick={() => setIsLoggedIn(true)} className="btn-primary w-full">{mode === 'register' ? t('account.register') : t('account.login')}</button>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-px bg-charcoal/10" />
                  <span className="text-xs text-charcoal/40">or</span>
                  <div className="flex-1 h-px bg-charcoal/10" />
                </div>
                <button onClick={() => setMode('otp')} className="btn-outline w-full">
                  <Phone className="h-4 w-4" /> {t('account.sendOtp')}
                </button>
                <div className="flex items-center justify-between text-sm">
                  <button onClick={() => setMode(mode === 'register' ? 'login' : 'register')} className="text-primary hover:text-primary-dark">
                    {mode === 'register' ? t('account.login') : t('account.register')}
                  </button>
                  <button onClick={() => setMode('reset')} className="text-charcoal/50 hover:text-primary">{t('account.forgotPassword')}</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  const tabs: { key: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: 'dashboard', label: t('account.dashboard'), icon: User },
    { key: 'orders', label: t('account.orders'), icon: ShoppingBag },
    { key: 'quotations', label: t('account.quotations'), icon: FileText },
    { key: 'wishlist', label: t('nav.wishlist'), icon: Heart },
    { key: 'addresses', label: t('account.addresses'), icon: MapPin },
    { key: 'business', label: t('account.businessDetails'), icon: Building2 },
    { key: 'invoices', label: t('account.invoices'), icon: Receipt },
    { key: 'returns', label: t('account.returns'), icon: RefreshCw },
  ];

  return (
    <>
      <SEO title={`${t('nav.account')} | JMC`} description="Your JMC account dashboard." />
      <div className="container-page pt-4">
        <Breadcrumbs crumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.account') }]} />
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading font-bold text-2xl text-charcoal">{t('nav.account')}</h1>
          <button onClick={() => setIsLoggedIn(false)} className="btn-ghost text-sm"><LogOut className="h-4 w-4" /> {t('account.logout')}</button>
        </div>

        {/* Verification status banner */}
        <div className="card p-4 mb-6 flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-success" />
            <span className="text-sm font-semibold text-success">{t('account.verified')}</span>
          </div>
          <span className="badge bg-success/10 text-success">{t('account.customerPricing')}</span>
          <span className="text-xs text-charcoal/50 ml-auto">{t('account.verificationStatus')}: Approved</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <nav className="card p-2 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.key ? 'bg-primary text-white' : 'text-charcoal/70 hover:bg-surface'
                  }`}
                >
                  <tab.icon className="h-4 w-4" /> {tab.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="card p-6">
              {activeTab === 'dashboard' && (
                <div>
                  <h2 className="font-heading font-semibold text-lg mb-4">Dashboard</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { label: t('account.orders'), value: '12', icon: ShoppingBag },
                      { label: t('account.quotations'), value: '5', icon: FileText },
                      { label: t('nav.wishlist'), value: '8', icon: Heart },
                      { label: 'Pending Returns', value: '1', icon: RefreshCw },
                    ].map((s, i) => (
                      <div key={i} className="bg-surface rounded-lg p-4 text-center">
                        <s.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                        <p className="font-heading font-bold text-xl text-charcoal">{s.value}</p>
                        <p className="text-xs text-charcoal/50">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === 'orders' && (
                <div>
                  <h2 className="font-heading font-semibold text-lg mb-4">{t('account.orders')}</h2>
                  <div className="space-y-3">
                    {[
                      { id: 'JMC-O1023', date: '2024-11-15', status: 'Delivered', total: '₹15,200' },
                      { id: 'JMC-O1018', date: '2024-11-02', status: 'In Transit', total: '₹8,400' },
                    ].map((o) => (
                      <div key={o.id} className="flex items-center justify-between p-3 bg-surface rounded-lg text-sm">
                        <div>
                          <p className="font-semibold text-charcoal">{o.id}</p>
                          <p className="text-xs text-charcoal/50">{o.date}</p>
                        </div>
                        <span className={`badge ${o.status === 'Delivered' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'}`}>{o.status}</span>
                        <p className="font-semibold text-charcoal">{o.total}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === 'quotations' && (
                <div>
                  <h2 className="font-heading font-semibold text-lg mb-4">{t('account.quotations')}</h2>
                  <div className="space-y-3">
                    {[
                      { id: 'JMC-Q123456', date: '2024-11-20', status: 'Quoted', items: 3 },
                      { id: 'JMC-Q123420', date: '2024-11-10', status: 'Accepted', items: 7 },
                    ].map((q) => (
                      <Link key={q.id} to={`/quotation-status?ref=${q.id}`} className="flex items-center justify-between p-3 bg-surface rounded-lg text-sm hover:bg-primary/5 transition-colors">
                        <div>
                          <p className="font-semibold text-charcoal">{q.id}</p>
                          <p className="text-xs text-charcoal/50">{q.date} · {q.items} items</p>
                        </div>
                        <span className={`badge ${q.status === 'Accepted' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'}`}>{q.status}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === 'wishlist' && (
                <div className="text-center py-8">
                  <Heart className="h-12 w-12 text-charcoal/20 mx-auto mb-3" />
                  <p className="text-charcoal/50 mb-4">{t('common.emptyWishlist')}</p>
                  <Link to="/wishlist" className="btn-primary">View Wishlist</Link>
                </div>
              )}
              {activeTab === 'addresses' && (
                <div>
                  <h2 className="font-heading font-semibold text-lg mb-4">{t('account.addresses')}</h2>
                  <div className="space-y-3">
                    <div className="p-4 border border-charcoal/10 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-sm">Home</p>
                        <span className="badge bg-primary/10 text-primary">Default</span>
                      </div>
                      <p className="text-sm text-charcoal/60">B-204, Sunrise Apartments, Satellite Road, Ahmedabad - 380015</p>
                    </div>
                    <button className="btn-outline w-full text-sm">+ Add New Address</button>
                  </div>
                </div>
              )}
              {activeTab === 'business' && (
                <div>
                  <h2 className="font-heading font-semibold text-lg mb-4">{t('account.businessDetails')}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div><span className="text-charcoal/50">Business Name:</span> <span className="font-medium">Patel Constructions</span></div>
                    <div><span className="text-charcoal/50">GSTIN:</span> <span className="font-medium">24ABCPP1234F1Z5</span></div>
                    <div><span className="text-charcoal/50">Type:</span> <span className="font-medium">Contractor</span></div>
                    <div><span className="text-charcoal/50">Status:</span> <span className="font-medium text-success">Verified</span></div>
                  </div>
                </div>
              )}
              {activeTab === 'invoices' && (
                <div>
                  <h2 className="font-heading font-semibold text-lg mb-4">{t('account.invoices')}</h2>
                  <div className="space-y-2">
                    {['INV-2024-156', 'INV-2024-142', 'INV-2024-128'].map((inv) => (
                      <div key={inv} className="flex items-center justify-between p-3 bg-surface rounded-lg text-sm">
                        <span className="font-medium">{inv}</span>
                        <button className="text-primary hover:underline text-xs">Download</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === 'returns' && (
                <div>
                  <h2 className="font-heading font-semibold text-lg mb-4">{t('account.returns')}</h2>
                  <div className="text-center py-6">
                    <Package className="h-12 w-12 text-charcoal/20 mx-auto mb-3" />
                    <p className="text-sm text-charcoal/50">No active return requests.</p>
                    <button className="btn-outline mt-4 text-sm">+ New Return Request</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
