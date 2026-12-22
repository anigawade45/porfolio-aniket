import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, Instagram, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';

const EMAIL = 'anigawade05@gmail.com';
const PHONE_DISPLAY = '+91 8830837435';
const PHONE_HREF = 'tel:+918830837435';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aniket-gawade-5095b52b2/',
    icon: <Linkedin size={15} aria-hidden="true" />,
    external: true
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/ani_gawade_45/',
    icon: <Instagram size={15} aria-hidden="true" />,
    external: true
  },
  {
    label: 'Email',
    href: `mailto:${EMAIL}`,
    icon: <Mail size={15} aria-hidden="true" />,
    external: false
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/918830837435',
    icon: <MessageCircle size={15} aria-hidden="true" />,
    external: true
  }
];

const formatTime = () => {
  const now = new Date();
  const h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'pm' : 'am';
  return `${h % 12 || 12}:${m}${ampm}`;
};

export const Contact = () => {
  const [timeStr, setTimeStr] = useState(() => formatTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeStr(formatTime());
    }, 1000 * 30);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mt-6 rounded-t-[24px] sm:rounded-t-[40px] bg-[#141312] text-[#f0ece6] px-5 sm:px-12 lg:px-24 pt-12 sm:pt-20 pb-7 sm:pb-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top CTA Block */}
        <div className="space-y-5 sm:space-y-7 pb-10 sm:pb-20">
          {/* Status Eyebrow */}
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#a39f98]">
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#8aa67d]/40" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#9ab88b]" />
            </span>
            <span>Available for new work</span>
          </div>

          {/* Massive Two-Line Headline */}
          <h2 className="text-[clamp(2.4rem,6.4vw,5.2rem)] font-extrabold tracking-[-0.04em] leading-[1.02]">
            <span className="block text-[#ece7e1]">Need something built?</span>
            <span className="block text-[#6d6b68]">Let&apos;s make it happen.</span>
          </h2>

          {/* Short Subtitle */}
          <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#a8a49e] max-w-md">
            I&apos;m available for full-time roles and freelance work: full-stack apps,
            backend systems, and AI products. Tell me what you need and I&apos;ll get
            back to you within a day.
          </p>

          {/* Action Pills */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-3 rounded-full bg-[#efeae3] hover:bg-white text-[#141312] pl-6 pr-2 py-2 text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Hire me</span>
              <span className="w-8 h-8 rounded-full bg-[#141312] text-[#efeae3] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </a>

            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-full border border-white/18 bg-transparent hover:bg-white/[0.06] hover:border-white/30 text-[#e8e3dc] px-6 h-12 text-sm font-medium transition-all duration-200 cursor-pointer"
            >
              See my work
            </Link>
          </div>

          {/* Direct Contact Details & Social Icons */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm text-[#c8c2ba]">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={14} aria-hidden="true" className="text-[#8d8882]" />
              <span>{EMAIL}</span>
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 tabular-nums hover:text-white transition-colors"
            >
              <Phone size={14} aria-hidden="true" className="text-[#8d8882]" />
              <span>{PHONE_DISPLAY}</span>
            </a>

            <div className="flex items-center gap-2 pt-0.5 sm:pt-0">
              {SOCIAL_LINKS.map(({ label, href, icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-[#d6d0c8] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Hairline Divider & 3-Column Footer Links */}
        <div className="pt-8 pb-8 sm:pt-10 sm:pb-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-8">
          {/* WORK Column */}
          <div className="lg:col-span-6 space-y-4">
            <span className="block font-mono text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#7d7973]">
              Work
            </span>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-sm font-medium text-[#e5dfd7]">
              {[
                { label: 'Technical Skills', to: '/skills' },
                { label: 'Achievements & Certs', to: '/achievements' },
                { label: 'Featured Projects', to: '/projects' },
                { label: 'Social Accounts', to: '/social' }
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* NAVIGATE Column */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block font-mono text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#7d7973]">
              Navigate
            </span>
            <ul className="space-y-2.5 text-sm font-medium text-[#e5dfd7]">
              <li>
                <Link
                  to="/"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/story"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  My story
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* STATUS Column */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block font-mono text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#7d7973]">
              Contact &amp; Status
            </span>
            <ul className="space-y-2.5 text-sm font-medium text-[#e5dfd7]">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={PHONE_HREF}
                  className="tabular-nums hover:text-white transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="text-[#cfcac2]">Available · Local time {timeStr}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11.5px] text-[#8d8882]">
          <span>© 2026 Aniket Gawade. Designed and built by Aniket.</span>

          <a
            href={`mailto:${EMAIL}`}
            className="underline underline-offset-4 hover:text-[#f0ece6] transition-colors"
          >
            {EMAIL}
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 hover:text-[#f0ece6] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
