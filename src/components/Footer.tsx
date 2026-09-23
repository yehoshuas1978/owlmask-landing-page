import Link from 'next/link';
import { ExternalLink, PlayCircle, FileText } from 'lucide-react';
import { portalOrigin } from '@/lib/portal';

export default function Footer() {
    return (
        <footer className="bg-[#080809] border-t border-[#27272a] pt-16 pb-8">
            <div className="max-w-[1280px] mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <h3 className="text-white font-semibold mb-4">Product</h3>
                        <ul className="space-y-2">
                            <li><a href={portalOrigin} className="text-gray-400 hover:text-white text-sm transition-colors">Customer portal</a></li>
                            <li><Link href="/#features" className="text-gray-400 hover:text-white text-sm transition-colors">Features</Link></li>
                            <li><Link href="/#videos" className="text-gray-400 hover:text-white text-sm transition-colors">Videos</Link></li>
                            <li><Link href="/#faq" className="text-gray-400 hover:text-white text-sm transition-colors">FAQ</Link></li>
                            <li><Link href="/#pricing" className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</Link></li>
                            <li><Link href="/docs/intro" className="text-gray-400 hover:text-white text-sm transition-colors">Documentation</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li><Link href="/blog" className="text-gray-400 hover:text-white text-sm transition-colors">Blog</Link></li>
                            <li><Link href="/resources" className="text-gray-400 hover:text-white text-sm transition-colors">Whitepapers & Guides</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-4">Resources</h3>
                        <ul className="space-y-2">
                            <li><Link href="/community" className="text-gray-400 hover:text-white text-sm transition-colors">Community</Link></li>
                            {/* Was a link to /license, which rendered a simulated licence-key
                                viewer rather than any legal document -- the label promised
                                terms that do not exist. Restore this once real terms are
                                published. */}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href={portalOrigin} className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                                    <ExternalLink size={15} /> Open customer portal
                                </a>
                            </li>
                            <li>
                                <Link href="/#videos" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                                    <PlayCircle size={15} /> Watch the demos
                                </Link>
                            </li>
                            <li>
                                <Link href="/resources" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                                    <FileText size={15} /> Guides & whitepapers
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-[#27272a] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-white tracking-tight">OwlMask</span>
                        <span className="text-gray-500 text-sm">© {new Date().getFullYear()}</span>
                    </div>
                    <p className="text-gray-500 text-sm">
                        The autonomous data masking ecosystem.
                    </p>
                </div>
            </div>
        </footer>
    );
}
