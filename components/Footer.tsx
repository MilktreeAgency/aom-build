import React from 'react';
import { Button } from './ui/Button';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 text-white border-t border-white/10">
      <div className="py-24 relative overflow-hidden">
         {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 font-heading">
            Ready to discuss <br/>
            <span className="text-accent-500">your project?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Stop guessing and start building. Secure your consultation with Southampton's most reliable team.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Button size="lg" className="w-full sm:w-auto shadow-accent-500/25 shadow-2xl">
              Book a Free Site Visit
            </Button>
            <div className="flex items-center gap-3 text-lg font-medium">
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                 <Phone size={20} className="text-accent-500" />
               </div>
               023 8000 1234
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <img
                src="/aom-build-logo-files/aom-logo-colour.png"
                alt="AOM Build Logo"
                className="h-12 w-auto mb-6"
              />
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Premium extensions and renovations across Hampshire. Better management, better results.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-slate-400 hover:text-white"><Instagram size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-white"><Facebook size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-white"><Linkedin size={20} /></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-accent-500">About Us</a></li>
                <li><a href="#" className="hover:text-accent-500">Our Projects</a></li>
                <li><a href="#" className="hover:text-accent-500">Reviews</a></li>
                <li><a href="#" className="hover:text-accent-500">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Services</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-accent-500">Home Extensions</a></li>
                <li><a href="#" className="hover:text-accent-500">Full Renovations</a></li>
                <li><a href="#" className="hover:text-accent-500">Roofing Services</a></li>
                <li><a href="#" className="hover:text-accent-500">Kitchens & Bathrooms</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-accent-500 shrink-0 mt-1" />
                  <span>123 Construction Way,<br/>Southampton, SO14 7DZ</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-accent-500 shrink-0" />
                  <span>023 8000 1234</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-accent-500 shrink-0" />
                  <span>hello@aombuild.co.uk</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} AOM Build Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};