import React from 'react';
import Link from 'next/link';
import { CheckCircle2, XCircle, ShieldCheck, Zap, Cpu, ServerOff, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import CompareLinks from '@/components/CompareLinks';
import JsonLd from '@/components/JsonLd';
import { FALLBACK_CATALOG, formatCatalogTerms, getCatalogProduct } from '@/lib/catalog';
import { portalOrigin } from '@/lib/portal';

const owlmaskSdk = getCatalogProduct(FALLBACK_CATALOG, 'owlmask-sdk');

export const metadata: Metadata = {
    title: 'OwlMask SDK vs. Cloud DLPs & Private AI | Self-Hosted AI Privacy Engine',
    description: 'Compare OwlMask SDK and its built-in LiteLLM guardrail against Google Cloud SDP, AWS Comprehend, and Private AI. Self-hosted PII masking with math-preserving profiles and streaming rehydration.',
    alternates: { canonical: '/compare/llm-privacy-gateway' },
};

const rows = [
    {
        feature: 'Deployment & Data Residency',
        owlmask: { ok: true, text: '100% inside your VPC / Air-Gapped. Zero external telemetry.' },
        other: { ok: false, text: 'Must send unmasked text to external cloud APIs (Google SDP, AWS).' },
    },
    {
        feature: 'LLM Egress Architecture',
        owlmask: { ok: true, text: 'Direct REST API plus bundled LiteLLM guardrail plugin with strict assurance policies.' },
        other: { ok: false, text: 'Passive detection API only. Applications must build their own proxy.' },
    },
    {
        feature: 'Math & Reasoning Preservation',
        owlmask: { ok: true, text: 'Preserves financial & payroll figures byte-for-byte while masking IDs.' },
        other: { ok: false, text: 'Blindly redacts all numbers to [NUMBER], breaking AI calculations.' },
    },
    {
        feature: 'De-Masking / Rehydration',
        owlmask: { ok: true, text: 'Stateless client-side rehydration. Zero server storage, no database honeypot.' },
        other: { ok: false, text: 'None, or centralized token vault databases with high breach exposure.' },
    },
    {
        feature: 'System Prompt Protection',
        owlmask: { ok: true, text: 'Enforces server-owned prompts. Rejects unmasked caller system prompts.' },
        other: { ok: false, text: 'User message only; system instructions pass through completely unmasked.' },
    },
    {
        feature: 'RAG & Multimodal Pipeline',
        owlmask: { ok: true, text: 'Parses PDFs, structured Markdown pipe tables, and synthetic visual OCR.' },
        other: { ok: false, text: 'Flat strings only. Engineering teams must build custom RAG parsers.' },
    },
    {
        feature: 'Pricing Model',
        owlmask: { ok: true, text: `Flat self-hosted rate (${formatCatalogTerms(owlmaskSdk)}). Predictable budget.` },
        other: { ok: false, text: 'Per-character / per-request meter billing that scales with AI usage.' },
    },
];

export default function CompareLlmPrivacyGateway() {
    return (
        <main className="min-h-screen bg-black text-white pt-24 pb-16">
            <JsonLd data={{
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                name: 'OwlMask SDK vs. Cloud DLPs & Private AI',
                description: metadata.description,
                url: 'https://www.owltable.net/compare/llm-privacy-gateway',
                about: [
                    { '@type': 'SoftwareApplication', name: owlmaskSdk.name, url: 'https://www.owltable.net/#pricing' },
                    { '@type': 'SoftwareApplication', name: 'Google Cloud Sensitive Data Protection' },
                    { '@type': 'SoftwareApplication', name: 'Private AI' },
                ],
            }} />
            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[140px] mix-blend-screen opacity-50" />
                <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen opacity-40" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20 pt-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-amber-500/30 rounded-full bg-amber-500/10 backdrop-blur-sm">
                        <Zap className="h-4 w-4 text-amber-400" />
                        <span className="text-xs font-semibold text-amber-300 tracking-wider uppercase">Zero-Trust AI Egress</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                        The Air-Gapped <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-300">
                            LLM Privacy Gateway
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
                        Why send unmasked text to cloud APIs just to mask it? OwlMask SDK runs inside your perimeter—directly via REST API or through its optional LiteLLM guardrail—keeping customer PII local while preserving exact numbers for AI calculations.
                    </p>
                </div>

                {/* Comparison Table */}
                <div className="mb-24">
                    <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-2xl overflow-x-auto shadow-2xl">
                        <table className="w-full text-left border-collapse min-w-[720px]">
                            <thead>
                                <tr>
                                    <th className="p-6 border-b border-zinc-800 text-xl font-semibold text-gray-300 w-1/3">Feature</th>
                                    <th className="p-6 border-b border-zinc-800 bg-amber-900/20 w-1/3 border-l border-zinc-800">
                                        <div className="text-2xl font-bold text-amber-400 flex items-center gap-2">
                                            <Zap className="h-6 w-6" /> OwlMask SDK
                                        </div>
                                    </th>
                                    <th className="p-6 border-b border-zinc-800 text-xl font-semibold text-gray-400 w-1/3 border-l border-zinc-800">
                                        Cloud DLPs & Generic Maskers
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {rows.map((row) => (
                                    <tr key={row.feature} className="hover:bg-zinc-800/30 transition-colors">
                                        <td className="p-6 text-gray-300 font-medium">{row.feature}</td>
                                        <td className="p-6 bg-amber-900/10 border-l border-zinc-800">
                                            <span className="flex items-center gap-2 text-amber-200">
                                                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" /> {row.owlmask.text}
                                            </span>
                                        </td>
                                        <td className="p-6 border-l border-zinc-800 text-gray-400">
                                            <span className="flex items-center gap-2">
                                                <XCircle className="w-5 h-5 shrink-0 text-rose-400" /> {row.other.text}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Deep Dive Pillars */}
                <div className="grid md:grid-cols-3 gap-8 mb-24">
                    <div className="glass-card p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl relative overflow-hidden">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-6">
                            <ServerOff className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">1. The Data Sovereignty Trap</h3>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            To de-identify data with Google Cloud SDP or AWS Comprehend, you must transmit raw, unmasked text to an external cloud vendor first. If your compliance rules mandate zero external data egress, cloud DLPs violate the very boundary you are trying to enforce. OwlMask runs 100% in your network.
                        </p>
                    </div>

                    <div className="glass-card p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl relative overflow-hidden">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
                            <Cpu className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">2. Math & Reasoning Preservation</h3>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            Generic maskers replace figures with static tokens like <code className="text-rose-300 bg-rose-950/50 px-1 py-0.5 rounded">[NUMBER]</code>, destroying an LLM&apos;s ability to audit expenses, calculate payroll tax, or summarize invoices. OwlMask tokenizes identifiers but preserves amounts byte-for-byte, enabling real mathematical reasoning.
                        </p>
                    </div>

                    <div className="glass-card p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl relative overflow-hidden">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">3. Fail-Closed Egress Boundary</h3>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            Passive detection APIs leave assurance and error-handling to guesswork. OwlMask SDK enforces explicit assurance policies (including <code className="text-amber-300 bg-amber-950/50 px-1 py-0.5 rounded">ABSTAIN</code> and <code className="text-amber-300 bg-amber-950/50 px-1 py-0.5 rounded">BLOCK</code>) and ships with a ready-to-run LiteLLM guardrail plugin so unassured prompts stop before reaching upstream providers.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="text-center bg-gradient-to-r from-amber-950/30 via-zinc-900/60 to-blue-950/30 border border-zinc-800 rounded-2xl p-12 shadow-2xl">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Protect Your Enterprise AI Egress Today
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg">
                        Test OwlMask SDK on your own infrastructure with real prompts, real documents, and your choice of local or hosted models.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href={portalOrigin}
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400 transition hover:shadow-[0_0_30px_rgba(245,158,11,0.4)]"
                        >
                            Request 30-Day Evaluation <ArrowRight className="w-4 h-4" />
                        </a>
                        <Link
                            href="/#pricing"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/10 transition"
                        >
                            Explore Pricing
                        </Link>
                    </div>
                </div>

                <CompareLinks current="llm-privacy-gateway" />
            </div>
        </main>
    );
}
