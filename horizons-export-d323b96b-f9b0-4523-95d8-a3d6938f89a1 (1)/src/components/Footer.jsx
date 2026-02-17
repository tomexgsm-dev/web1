import React from 'react';
import { Code2, Github, Linkedin, Twitter } from 'lucide-react';
import { ADMIN_EMAIL } from '@/config/emailConfig';
const Footer = () => {
  return <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Code2 size={20} />
              </div>
              <span className="text-xl font-bold font-sora text-white">
                Web<span className="text-blue-500">Nova</span>
              </span>
            </a>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
              W WebNova tworzę nowoczesne strony i aplikacje internetowe, które pomagają firmom rosnąć. 
              Jakość, terminowość i partnerstwo w biznesie.
            </p>
            <div className="flex gap-4">
              {[Github, Linkedin, Twitter].map((Icon, i) => <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300">
                  <Icon size={20} />
                </a>)}
            </div>
          </div>

          <div>
            <span className="block font-bold text-white mb-6">Nawigacja</span>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#about" className="hover:text-blue-500 transition-colors">O mnie</a></li>
              <li><a href="#services" className="hover:text-blue-500 transition-colors">Usługi</a></li>
              <li><a href="#portfolio" className="hover:text-blue-500 transition-colors">Portfolio</a></li>
              <li><a href="#pricing" className="hover:text-blue-500 transition-colors">Cennik</a></li>
            </ul>
          </div>

          <div>
            <span className="block font-bold text-white mb-6">Kontakt</span>
            <ul className="space-y-4 text-slate-400">
              <li>
                <a href={`mailto:${ADMIN_EMAIL}`} className="hover:text-blue-500 transition-colors">
                  {ADMIN_EMAIL}
                </a>
              </li>
              <li>
                <a href="tel:+48669582886" className="hover:text-blue-500 transition-colors">
                  +48 669 582 886
                </a>
              </li>
              <li>Warszawa, Polska</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-sm">© 2025 WebNova. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-slate-600">
            <a href="#" className="hover:text-slate-400 transition-colors">Polityka Prywatności</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Regulamin</a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;