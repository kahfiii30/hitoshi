import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import Button from '../components/Button';
import { siteData } from '../data/siteData';

export default function Contact() {
  const { contact } = siteData;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const business = document.getElementById('business').value;
    const contactInfo = document.getElementById('contact_info').value;
    
    const systemSelect = document.getElementById('system_type');
    const systemType = systemSelect.value;
    
    const budgetSelect = document.getElementById('budget');
    const budget = budgetSelect.options[budgetSelect.selectedIndex].text;
    
    const problem = document.getElementById('problem').value;

    const waMessage = `Halo Admin Hitoshi Studio, saya butuh sistem untuk masalah bisnis saya!

*Nama:* ${name}
*Bisnis/Profesi:* ${business}
*Kontak WA:* ${contactInfo}
*Sistem yang Diinginkan:* ${systemType}
*Budget Range:* ${budget}

*Problem Utama yang Dihadapi:*
${problem}`;

    const encodedMessage = encodeURIComponent(waMessage);
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="contact" className="py-8 md:py-16 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] -z-10"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto glass-panel border-accent/20 rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
          
          {/* Contact Info */}
          <div className="lg:w-2/5 p-8 md:p-14 bg-card/50 relative overflow-hidden flex flex-col justify-between border-r border-border/50">
            <div className="relative z-10">
              <h3 className="text-2xl md:text-4xl font-bold font-serif mb-3 md:mb-4">{contact.ctaHeading}</h3>
              <p className="text-foreground/70 mb-8 md:mb-10 text-sm leading-relaxed font-light">
                {contact.ctaSubtext}
              </p>
              
              <div className="space-y-6">
                <a href={`mailto:${contact.email}`} className="flex items-center gap-4 text-sm font-medium hover:text-accent transition-colors">
                  <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-accent">
                    <Mail size={18} />
                  </div>
                  {contact.email}
                </a>
                <a href={contact.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-4 text-sm font-medium hover:text-accent transition-colors">
                  <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-accent">
                    <FaInstagram size={18} />
                  </div>
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-3/5 p-8 md:p-14 bg-background/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2">Nama Lengkap</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-5 py-4 rounded-xl border border-border bg-background focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300 text-sm"
                    placeholder="Nama Anda"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="business" className="block text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2">Jenis Bisnis / Profesi</label>
                  <input 
                    type="text" 
                    id="business" 
                    className="w-full px-5 py-4 rounded-xl border border-border bg-background focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300 text-sm"
                    placeholder="Contoh: Toko Online, Freelancer"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="system_type" className="block text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2">Sistem yang Diinginkan</label>
                  <select 
                    id="system_type"
                    className="w-full px-5 py-4 rounded-xl border border-border bg-background focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300 text-sm appearance-none"
                    required
                  >
                    <option value="">Pilih sistem...</option>
                    {siteData.systemTypes && siteData.systemTypes.map((sys, idx) => (
                      <option key={idx} value={sys}>{sys}</option>
                    ))}
                    <option value="Lainnya">Lainnya / Konsultasi Dulu</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="block text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2">Budget Range</label>
                  <select 
                    id="budget"
                    className="w-full px-5 py-4 rounded-xl border border-border bg-background focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300 text-sm appearance-none"
                    required
                  >
                    <option value="">Pilih range budget...</option>
                    <option value="Di bawah Rp500rb">Di bawah Rp500.000</option>
                    <option value="Rp500rb - Rp1 Juta">Rp500.000 - Rp1.000.000</option>
                    <option value="Rp1 Juta - Rp3 Juta">Rp1.000.000 - Rp3.000.000</option>
                    <option value="Belum Tahu / Fleksibel">Belum Tahu / Fleksibel</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact_info" className="block text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2">Kontak WhatsApp</label>
                <input 
                  type="text" 
                  id="contact_info" 
                  className="w-full px-5 py-4 rounded-xl border border-border bg-background focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300 text-sm"
                  placeholder="Nomor WA yang bisa dihubungi"
                  required
                />
              </div>

              <div>
                <label htmlFor="problem" className="block text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2">Ceritakan Problem Utama</label>
                <textarea 
                  id="problem" 
                  rows="4" 
                  className="w-full px-5 py-4 rounded-xl border border-border bg-background focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-300 text-sm resize-none"
                  placeholder="Ceritakan kendala operasional, masalah pencatatan, atau hambatan promosi Anda..."
                  required
                ></textarea>
              </div>
              
              <Button type="submit" className="w-full py-5 flex items-center justify-center gap-3">
                Kirim Masalah Anda <Send size={18} />
              </Button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
