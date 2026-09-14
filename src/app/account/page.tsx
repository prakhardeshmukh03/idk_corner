'use client';

import { useState } from 'react';
import Link from 'next/link';
import { User, Package, MapPin, Heart, LogOut, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses'>('orders');

  // Sample orders state
  const mockOrders = [
    {
      id: 'IDK-98421',
      date: '2026-09-10',
      status: 'In Production',
      total: 5499,
      items: [
        { name: 'Custom "Good Vibes Only" Neon Sign', size: 'Medium (24 in)', color: 'Electric Pink' }
      ]
    },
    {
      id: 'IDK-81204',
      date: '2026-08-28',
      status: 'Delivered',
      total: 3999,
      items: [
        { name: 'Game Over LED Neon Sign', size: 'Standard', color: 'Cyan Blue' }
      ]
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-brand-dark min-h-screen">
      <div className="container-custom max-w-6xl">
        <div className="mb-10 pb-6 border-b border-white/10">
          <span className="text-brand-pink text-xs font-bold tracking-[0.2em] uppercase">MY ACCOUNT</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1 tracking-tight">
            WELCOME BACK, ALEX
          </h1>
          <p className="text-white/50 text-sm mt-1">Manage your custom neon sign orders, addresses, and account details.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-between transition-all ${
                activeTab === 'orders'
                  ? 'bg-brand-pink text-white shadow-[0_0_15px_rgba(255,45,117,0.4)]'
                  : 'bg-brand-charcoal/60 text-white/70 hover:bg-brand-charcoal hover:text-white border border-white/5'
              }`}
            >
              <span className="flex items-center gap-3">
                <Package className="w-4 h-4" />
                My Orders
              </span>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{mockOrders.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 transition-all ${
                activeTab === 'profile'
                  ? 'bg-brand-pink text-white shadow-[0_0_15px_rgba(255,45,117,0.4)]'
                  : 'bg-brand-charcoal/60 text-white/70 hover:bg-brand-charcoal hover:text-white border border-white/5'
              }`}
            >
              <User className="w-4 h-4" />
              Profile & Details
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 transition-all ${
                activeTab === 'addresses'
                  ? 'bg-brand-pink text-white shadow-[0_0_15px_rgba(255,45,117,0.4)]'
                  : 'bg-brand-charcoal/60 text-white/70 hover:bg-brand-charcoal hover:text-white border border-white/5'
              }`}
            >
              <MapPin className="w-4 h-4" />
              Saved Addresses
            </button>

            <Link
              href="/wishlist"
              className="w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 bg-brand-charcoal/60 text-white/70 hover:bg-brand-charcoal hover:text-white border border-white/5 transition-all"
            >
              <Heart className="w-4 h-4 text-brand-pink" />
              Saved Wishlist
            </Link>

            <button
              className="w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 text-red-400 hover:bg-red-500/10 transition-all mt-4"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>

          {/* Main Content Pane */}
          <div className="lg:col-span-3">
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  Order History
                </h2>
                
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="bg-brand-charcoal rounded-2xl p-6 border border-white/10 hover:border-brand-pink/30 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                        <div>
                          <span className="text-xs text-white/50">Order Number</span>
                          <p className="text-white font-extrabold text-lg">{order.id}</p>
                        </div>
                        <div>
                          <span className="text-xs text-white/50">Date Placed</span>
                          <p className="text-white font-medium text-sm">{order.date}</p>
                        </div>
                        <div>
                          <span className="text-xs text-white/50">Status</span>
                          <span className={`block text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mt-0.5 ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-brand-pink/20 text-brand-pink border border-brand-pink/30'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-white/50">Total</span>
                          <p className="text-brand-gold font-extrabold text-base">₹{order.total.toLocaleString('en-IN')}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between text-sm">
                            <span className="text-white font-medium">{item.name}</span>
                            <span className="text-white/50 text-xs">{item.size} • {item.color}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/10 space-y-6">
                <h2 className="text-xl font-bold text-white">Personal Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/60 block mb-1">Full Name</label>
                    <input type="text" defaultValue="Alex Sharma" className="input-field text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 block mb-1">Email Address</label>
                    <input type="email" defaultValue="alex@example.com" className="input-field text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 block mb-1">Phone Number</label>
                    <input type="tel" defaultValue="+91 98765 43210" className="input-field text-sm" />
                  </div>
                </div>
                <button className="btn-primary text-sm py-2.5 px-6">Save Changes</button>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white">Saved Shipping Address</h2>
                  <button className="btn-secondary text-xs py-1.5 px-3">+ Add New</button>
                </div>
                <div className="p-4 rounded-xl border border-white/10 bg-black/30">
                  <p className="text-white font-bold text-sm">Alex Sharma</p>
                  <p className="text-white/60 text-xs mt-1">Flat 402, Skyline Residency, Bandra West</p>
                  <p className="text-white/60 text-xs">Mumbai, Maharashtra - 400050</p>
                  <p className="text-white/60 text-xs mt-1">Phone: +91 98765 43210</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
