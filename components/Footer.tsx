export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800" style={{backgroundColor: '#0b1020'}}>
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Our Product */}
          <div>
            <h3 className="font-semibold text-white mb-4">Our Product</h3>
            <div className="space-y-3">
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Solutions</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Status</a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4">Resources</h3>
            <div className="space-y-3">
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Packages</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Press</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Research</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Blog</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Support</a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <div className="space-y-3">
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Contact</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">About</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Careers</a>
            </div>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4">Social</h3>
            <div className="space-y-3 mb-6">
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">LinkedIn</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Twitter</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Email Us</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Newsletter</a>
            </div>

            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <div className="space-y-3">
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="block text-slate-400 hover:text-white text-sm transition-colors">Platform Service Agreement</a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8">
          <p className="text-slate-500 text-sm text-center">
            Copyright © 2025 CarbonCut, Inc. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
