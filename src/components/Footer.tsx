
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-black text-gray-400 py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-sm">
                    &copy; 2026 all rights reserved by code raptor
                </p>
                <div className="flex gap-6 text-sm font-medium">
                    <Link href="#" className="hover:text-white transition-colors">
                        About Us
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        Contact Us
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        Privacy Policy
                    </Link>
                </div>
            </div>
        </footer>
    );
}
