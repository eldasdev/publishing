import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-white rounded"></div>
              <span className="text-xl font-bold">Academic Press</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed max-w-md">
              A leading platform for academic and business publications, providing access to
              cutting-edge research, case studies, and educational materials for professionals
              and institutions worldwide.
            </p>
          </div>

          {/* Publications */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Publications</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/publications?type=article" className="text-slate-300 hover:text-white">Articles</Link></li>
              <li><Link to="/publications?type=case_study" className="text-slate-300 hover:text-white">Case Studies</Link></li>
              <li><Link to="/publications?type=book" className="text-slate-300 hover:text-white">Books</Link></li>
              <li><Link to="/collections" className="text-slate-300 hover:text-white">Collections</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-slate-300 hover:text-white">About</Link></li>
              <li><Link to="/contact" className="text-slate-300 hover:text-white">Contact</Link></li>
              <li><Link to="/careers" className="text-slate-300 hover:text-white">Careers</Link></li>
              <li><Link to="/press" className="text-slate-300 hover:text-white">Press</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2024 Academic Press. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-slate-400 hover:text-white text-sm">Privacy Policy</Link>
            <Link to="/terms" className="text-slate-400 hover:text-white text-sm">Terms of Service</Link>
            <Link to="/accessibility" className="text-slate-400 hover:text-white text-sm">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}