'use client';

import React, { useState, useEffect } from 'react';
import { Code, Database, type LucideIcon } from 'lucide-react';
import {
  FALLBACK_CATALOG,
  formatBillingTerms,
  formatMonthlyPrice,
  formatPricePeriod,
  getCatalogProduct,
  normalizePortalOrigin,
  resolveCatalog,
  type CatalogProduct,
  type ProductCode,
} from '@/lib/catalog';
import { portalOrigin } from '@/lib/portal';

interface ProductPresentation {
  code: ProductCode;
  icon: LucideIcon;
  colorClass: string;
  borderClass: string;
  btnClass: string;
  badgeClass: string;
  advantage: string;
  badge: string;
}

type PresentedProduct = ProductPresentation & CatalogProduct;

const PRODUCT_PRESENTATION: readonly ProductPresentation[] = [
  {
    code: 'owltable',
    icon: Database,
    colorClass: 'text-blue-400',
    borderClass: 'border-blue-500/50',
    btnClass: 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]',
    badgeClass: 'bg-blue-500 text-white',
    badge: 'FLAGSHIP',
    advantage: 'A complete Jobs-first workflow for dependable test data, without forcing teams to stitch together separate provisioning, masking, and verification tools.',
  },
  {
    code: 'owlmask-sdk',
    icon: Code,
    colorClass: 'text-purple-400',
    borderClass: 'border-purple-500/40',
    btnClass: 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(147,51,234,0.25)]',
    badgeClass: 'bg-purple-500 text-white',
    badge: 'ENGINE & GUARDRAIL',
    advantage: 'Self-hosted REST API for free-text, PDF, and image PII masking, complete with an optional LiteLLM guardrail and client-side rehydration for AI pipelines.',
  },
];

const ProductsAndPricing = () => {
  const [catalog, setCatalog] = useState<readonly CatalogProduct[]>(FALLBACK_CATALOG);

  const products: PresentedProduct[] = PRODUCT_PRESENTATION.map((presentation) => ({
    ...presentation,
    ...getCatalogProduct(catalog, presentation.code),
  }));

  useEffect(() => {
    const configuredPortalOrigin = normalizePortalOrigin(process.env.NEXT_PUBLIC_PORTAL_URL);
    const fetchCatalog = async () => {
      if (!configuredPortalOrigin) return;
      try {
        const response = await fetch(`${configuredPortalOrigin}/api/v1/public/catalog`);
        if (!response.ok) return;
        setCatalog(resolveCatalog(await response.json()));
      } catch {
        // The static catalog remains available when the optional portal is down.
      }
    };
    fetchCatalog();
  }, []);

  return (
    <section className="py-24 bg-black relative overflow-hidden" id="pricing">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-white sm:text-5xl tracking-tight">
            Simple, Self-Hosted Licensing
          </h2>
          <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto">
            Use OwlTable for governed database provisioning, or embed OwlMask SDK directly into your services and AI workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div key={product.code} className={`bg-zinc-900/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border ${product.borderClass} flex flex-col relative overflow-hidden transition-transform hover:-translate-y-1`}>
              <div className={`absolute top-0 right-0 ${product.badgeClass} text-xs font-bold px-4 py-1.5 rounded-bl-lg`}>
                {product.badge}
              </div>

              <div className="flex items-center gap-4 mb-6">
                <product.icon className={`w-10 h-10 ${product.colorClass}`} />
                <h3 className="text-3xl font-bold text-white">{product.name}</h3>
              </div>

              <div className="flex-grow space-y-6 mb-8">
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">What it does</h4>
                  <p className="text-gray-300 text-lg">{product.description}</p>
                </div>
                <div>
                  <h4 className={`text-sm font-bold uppercase tracking-wider mb-2 ${product.colorClass}`}>The Advantage</h4>
                  <p className="text-gray-400 text-lg">{product.advantage}</p>
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-zinc-800 flex items-end justify-between gap-4">
                <div>
                  <span className="text-5xl font-extrabold text-white">{formatMonthlyPrice(product.priceMonthlyCents)}</span>
                  <span className="text-gray-500 font-medium ml-2">{formatPricePeriod(product.billingPeriod)}</span>
                  <div className="text-gray-500 text-sm mt-1">{formatBillingTerms(product.billingPeriod)}</div>
                </div>
                <a
                  href={portalOrigin}
                  className={`px-8 py-4 rounded-xl font-bold transition-all hover:scale-[1.02] text-center ${product.btnClass}`}
                >
                  Request {product.trialDays}-Day Trial
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works Footer */}
        <div className="mt-24 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>
          <h3 className="text-2xl font-bold text-white mb-8">How Buying Works</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xl mx-auto mb-4 border border-blue-500/30">1</div>
              <h4 className="text-lg font-semibold text-white mb-2">Request Trial</h4>
              <p className="text-gray-400 text-sm">Open the customer portal, sign in, and start a {catalog[0].trialDays}-day trial for the product you want to evaluate.</p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-xl mx-auto mb-4 border border-purple-500/30">2</div>
              <h4 className="text-lg font-semibold text-white mb-2">Validate Locally</h4>
              <p className="text-gray-400 text-sm">Install the software on your own servers. Validate it securely against your real data without outbound vendor calls.</p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xl mx-auto mb-4 border border-emerald-500/30">3</div>
              <h4 className="text-lg font-semibold text-white mb-2">Purchase</h4>
              <p className="text-gray-400 text-sm">If it fits, we issue a standard annual invoice. No surprise usage metering or auto-renewals.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsAndPricing;
