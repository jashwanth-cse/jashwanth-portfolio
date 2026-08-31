'use client';
import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Linkedin, Phone } from 'lucide-react';

const ContactLogo = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-6 text-pink-500">
    <path d="M 5 19 L 19 5 M 9 5 L 19 5 L 19 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FirebaseLogo = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.89 15.672L6.855 9.94c.2-.39.73-.39.93 0l1.835 3.515 2.5-7.75c.15-.46.8-.46.95 0l4.57 14.15-5.325 2.99c-.43.24-.95.24-1.38 0L3.89 15.672z" fill="#FFA000"/>
    <path d="M11.62 15.705l-1.835-3.515-2.965 5.73 4.8 2.68z" fill="#F57C00"/>
    <path d="M15.02 5.705l4.57 14.15-8.56 4.8-4.175-2.345 8.165-16.605z" fill="#FFCA28"/>
  </svg>
);

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const autofillTemplate = `Hello Jashwanth, I am reaching out to discuss an exciting opportunity at our place.\n\n## Position Details:\n\n## Company Details:\n`;

  const handleAutofill = () => {
    setMessage(autofillTemplate);
  };

  const handleClear = () => {
    setMessage('');
  };

  const validateForm = () => {
    if (name.length < 2) {
      setErrorMessage('Name must be at least 2 characters long.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return false;
    }
    if (message.trim().length === 0) {
      setErrorMessage('Please enter a message.');
      return false;
    }
    setErrorMessage('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus('submitting');
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '7c06c093-a854-4550-b053-b0f2580019e8', // IMPORTANT: Replace this string with your real key!
          name,
          email,
          message,
        })
      });
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Something went wrong.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again.');
    }
  };

  return (
    <section id="contact" className="pt-24 pb-8 px-6 md:px-14 lg:px-20 w-full bg-[#0A0A0A] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-24">
        
        {/* Left Column */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:w-[40%] flex flex-col"
        >
          <ContactLogo />
          <h2 className="text-[42px] md:text-[52px] font-bold text-white leading-[1.1] mb-2 tracking-tight">
            It&apos;s time<br />to talk!<br />Contact me
          </h2>
          <p className="font-serif italic text-white/60 text-[18px] mb-8">
            26jashwanth@gmail.com
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="mailto:26jashwanth@gmail.com" className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] rounded-xl text-white/90 font-medium transition-all border border-white/10 hover:border-pink-500/50 shadow-sm">
              <Mail className="w-4 h-4 text-pink-400" /> Gmail
            </a>
            <a href="https://linkedin.com/in/jjashwanth" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] rounded-xl text-white/90 font-medium transition-all border border-white/10 hover:border-violet-500/50 shadow-sm">
              <Linkedin className="w-4 h-4 text-violet-400" /> LinkedIn
            </a>
            <a href="tel:+919597747827" className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] rounded-xl text-white/90 font-medium transition-all border border-white/10 hover:border-pink-500/50 shadow-sm">
              <Phone className="w-4 h-4 text-pink-400" /> Phone
            </a>
          </div>
        </motion.div>

        {/* Right Column Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:w-[60%] flex flex-col"
        >
          <p className="text-white/70 text-[16px] mb-10 leading-relaxed max-w-lg">
            I am actively open to internships, full-time roles, and exciting open-source collaborations. Fill out the form below or drop me a message directly!
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col gap-2 w-full">
                <label className="text-white/80 text-[15px] font-medium">Your Name</label>
                <input 
                  type="text" 
                  required 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  placeholder="John Doe"
                  className="bg-[#111111] border border-white/10 rounded-xl px-4 py-3.5 text-white/90 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all placeholder:text-white/20"
                />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="text-white/80 text-[15px] font-medium">Your Email</label>
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  placeholder="john@example.com"
                  className="bg-[#111111] border border-white/10 rounded-xl px-4 py-3.5 text-white/90 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all placeholder:text-white/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-white/80 text-[15px] font-medium">Your Message</label>
              <div>
                <textarea 
                  required 
                  value={message} 
                  onChange={e => setMessage(e.target.value)} 
                  placeholder="How can I help you?"
                  rows={6}
                  className="bg-[#111111] border border-white/10 rounded-xl px-4 py-3.5 text-white/90 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all w-full resize-none placeholder:text-white/20"
                />
                
                {/* Interactive Badges */}
                <div className="flex flex-wrap items-center gap-3 mt-3">
                  <button 
                    type="button" 
                    onClick={handleAutofill} 
                    className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-white/80 text-[13.5px] font-medium hover:bg-white/[0.08] hover:border-white/20 transition-all"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                    Interested In Hiring!
                  </button>
                  
                  {message.length > 0 && (
                    <button 
                      type="button" 
                      onClick={handleClear} 
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-[13.5px] font-medium hover:bg-red-500/20 transition-all"
                    >
                      Clear Message
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            {/* Status Messages */}
            {errorMessage && (
              <p className="text-red-400 text-[14.5px] font-medium bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
                {errorMessage}
              </p>
            )}
            {status === 'success' && (
              <p className="text-emerald-400 text-[14.5px] font-medium bg-emerald-500/10 px-4 py-2 rounded-lg border border-emerald-500/20">
                Message sent successfully! I will get back to you soon.
              </p>
            )}

            <button 
              type="submit" 
              disabled={status === 'submitting'}
              className="mt-2 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 text-white font-semibold text-[15px] shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all w-fit disabled:opacity-50 disabled:pointer-events-none"
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </motion.div>
        </div>

        {/* Bottom Footer Row */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 w-full">
          <div className="flex flex-wrap items-center gap-10">
            <div className="flex flex-col gap-1.5">
              <span className="text-white/60 text-[12px] uppercase tracking-wider font-semibold font-sans">Crafted By</span>
              <span className="font-serif italic text-white/90 text-[17px] border-b border-white/20 pb-0.5">Jashwanth J</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-white/60 text-[12px] uppercase tracking-wider font-semibold font-sans">Crafted Using</span>
              <span className="font-serif italic text-white/90 text-[17px] border-b border-white/20 pb-0.5">Next.js, TypeScript, FramerMotion</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-[12px] bg-white/[0.03] border border-white/10 shadow-sm transition-colors hover:bg-white/[0.06]">
            <span className="text-white/80 text-[14px] font-medium">Proudly Hosted on</span>
            <FirebaseLogo />
            <span className="text-white font-bold tracking-wide">Firebase</span>
          </div>
        </div>
      </div>
    </section>
  );
}
