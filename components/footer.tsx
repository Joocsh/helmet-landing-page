import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-black border-t border-gray-900 py-10 xs:py-12 sm:py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main footer content */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 xs:gap-8 sm:gap-10 md:gap-12 mb-10 xs:mb-12 sm:mb-16">
          {/* Brand */}
          <div className="space-y-4 xs:space-y-5 sm:space-y-6">
            <div className="flex items-center gap-2 xs:gap-3">
              <div className="w-7 xs:w-8 h-7 xs:h-8 bg-primary flex items-center justify-center font-black text-white text-sm xs:text-base">
                Δ
              </div>
              <span className="text-base xs:text-lg sm:text-xl font-black text-white">RIDESHIELD</span>
            </div>
            <p className="text-xs xs:text-sm text-gray-400">
              Premium helmets for motorcyclists who demand safety, style, and performance without compromise.
            </p>
            <div className="flex gap-3 xs:gap-4 mt-4 xs:mt-5 sm:mt-6">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Facebook className="w-4 xs:w-5 h-4 xs:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Instagram className="w-4 xs:w-5 h-4 xs:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter className="w-4 xs:w-5 h-4 xs:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Linkedin className="w-4 xs:w-5 h-4 xs:h-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4 xs:space-y-5 sm:space-y-6">
            <h4 className="font-black text-white uppercase tracking-wider text-xs xs:text-sm">Categories</h4>
            <ul className="space-y-2 xs:space-y-2.5 sm:space-y-3 text-xs xs:text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Full Face
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Sport
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Modular
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Kids
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4 xs:space-y-5 sm:space-y-6">
            <h4 className="font-black text-white uppercase tracking-wider text-xs xs:text-sm">Company</h4>
            <ul className="space-y-2 xs:space-y-2.5 sm:space-y-3 text-xs xs:text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4 xs:space-y-5 sm:space-y-6">
            <h4 className="font-black text-white uppercase tracking-wider text-xs xs:text-sm">Legal</h4>
            <ul className="space-y-2 xs:space-y-2.5 sm:space-y-3 text-xs xs:text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors uppercase text-xs tracking-wider">
                  Returns
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-900 py-6 xs:py-7 sm:py-8" />

        {/* Bottom footer */}
        <div className="flex flex-col xs:flex-col sm:flex-row justify-between items-center gap-3 xs:gap-4 sm:gap-6 text-xs text-gray-500 uppercase tracking-widest text-center xs:text-left">
          <p>
            © {currentYear} RIDESHIELD. ALL RIGHTS RESERVED.
          </p>
          <p>ENGINEERED FOR RIDERS WHO DEMAND THE BEST</p>
        </div>
      </div>
    </footer>
  )
}
