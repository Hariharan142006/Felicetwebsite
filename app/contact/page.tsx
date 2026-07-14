'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import styles from './page.module.css';

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  company: z.string().min(1, 'Company name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  brief: z.string().min(20, 'Please provide at least 20 characters'),
});

type FormData = z.infer<typeof schema>;

const serviceOptions = [
  'Construction',
  'Wind Energy',
  'IT Infrastructure',
  'Data Centers',
  'AV & Multimedia',
  'Construction Management',
  'Multiple Services',
];

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [cmsData, setCmsData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => setCmsData(data?.contact))
      .catch(console.error);
  }, []);

  const currentHero = cmsData?.hero || { title: 'Let\'s Talk.', sub: 'Tell us about your project. We\'ll get back within 24 hours.' };
  const currentOffices = cmsData?.offices || [
    {
      city: 'Chennai',
      badge: 'HQ',
      icon: '🏢',
      details: [
        { icon: '📞', text: '044-48520575', link: 'tel:04448520575' },
        { icon: '📱', text: '9790904987', link: 'tel:9790904987' },
        { icon: '✉️', text: 'sales@felicet.com', link: 'mailto:sales@felicet.com' }
      ]
    },
    {
      city: 'Uttarakhand',
      badge: '',
      icon: '🏔️',
      details: [
        { icon: '📍', text: 'North India Operations', link: '' }
      ]
    }
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('success');
        reset();
      } else {
        setStatus('idle');
        alert('Failed to submit the form. Please try again later.');
      }
    } catch {
      setStatus('idle');
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="label">Get in Touch</span>
            <h1 className={styles.heroTitle}>{currentHero.title}</h1>
            <p className={styles.heroSub}>
              {currentHero.sub}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className={`section ${styles.mainSection}`}>
        <div className="container">
          <div className={styles.grid}>
            {/* Left: Contact Info */}
            <motion.div
              className={styles.contactInfo}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              <div className={styles.infoCard}>
                <h2>Our Offices</h2>

                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {currentOffices.map((office: any, i: number) => (
                  <div key={i} className={styles.office}>
                    <div className={styles.officeHeader}>
                      <span className={styles.officeIcon}>{office.icon}</span>
                      <div>
                        <strong>{office.city}</strong>
                        {office.badge && <span className={styles.hqBadge}>{office.badge}</span>}
                      </div>
                    </div>
                    <div className={styles.officeDetails}>
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {office.details.map((detail: any, j: number) => (
                        detail.link ? (
                          <a key={j} href={detail.link} className={styles.detailItem}>
                            <span>{detail.icon}</span> {detail.text}
                          </a>
                        ) : (
                          <span key={j} className={styles.detailItem}>
                            <span>{detail.icon}</span> {detail.text}
                          </span>
                        )
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className={styles.mapWrapper}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.84916296526!2d80.00363799999999!3d13.047673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
                  width="100%"
                  height="280"
                  style={{ border: 0, borderRadius: 'var(--radius-md)', filter: 'invert(92%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Felicet Chennai Office"
                />
              </div>

              {/* Socials */}
              <div className={styles.socialRow}>
                {[
                  { label: 'LinkedIn', icon: 'in' },
                  { label: 'Instagram', icon: '◻' },
                  { label: 'Twitter/X', icon: '𝕏' },
                ].map(s => (
                  <a key={s.label} href="#" className={styles.socialBtn} aria-label={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              className={styles.formWrapper}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    className={styles.successState}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={styles.successIcon}>
                      <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                        <circle cx="30" cy="30" r="29" stroke="#F0A500" strokeWidth="2"/>
                        <motion.path
                          d="M18 30l9 9 15-18"
                          stroke="#F0A500"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 0.3, duration: 0.6 }}
                        />
                      </svg>
                    </div>
                    <h3>Message Received!</h3>
                    <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                    <button onClick={() => setStatus('idle')} className={styles.resetBtn}>Send Another →</button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    className={styles.form}
                    onSubmit={handleSubmit(onSubmit)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <h2 className={styles.formTitle}>Send Us a Message</h2>

                    <div className={styles.formRow}>
                      <div className={`${styles.field} ${errors.fullName ? styles.fieldError : ''}`}>
                        <label htmlFor="fullName">Full Name *</label>
                        <input id="fullName" type="text" placeholder="Arjun Sharma" {...register('fullName')} />
                        {errors.fullName && <span className={styles.errorMsg}>{errors.fullName.message}</span>}
                      </div>
                      <div className={`${styles.field} ${errors.company ? styles.fieldError : ''}`}>
                        <label htmlFor="company">Company Name *</label>
                        <input id="company" type="text" placeholder="Acme Corp Ltd." {...register('company')} />
                        {errors.company && <span className={styles.errorMsg}>{errors.company.message}</span>}
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <div className={`${styles.field} ${errors.email ? styles.fieldError : ''}`}>
                        <label htmlFor="email">Email Address *</label>
                        <input id="email" type="email" placeholder="arjun@company.com" {...register('email')} />
                        {errors.email && <span className={styles.errorMsg}>{errors.email.message}</span>}
                      </div>
                      <div className={`${styles.field} ${errors.phone ? styles.fieldError : ''}`}>
                        <label htmlFor="phone">Phone Number *</label>
                        <input id="phone" type="tel" placeholder="+91 98000 00000" {...register('phone')} />
                        {errors.phone && <span className={styles.errorMsg}>{errors.phone.message}</span>}
                      </div>
                    </div>

                    <div className={`${styles.field} ${errors.service ? styles.fieldError : ''}`}>
                      <label htmlFor="service">Service Interested In *</label>
                      <select id="service" {...register('service')}>
                        <option value="">— Select a service —</option>
                        {serviceOptions.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      {errors.service && <span className={styles.errorMsg}>{errors.service.message}</span>}
                    </div>

                    <div className={`${styles.field} ${errors.brief ? styles.fieldError : ''}`}>
                      <label htmlFor="brief">Project Brief *</label>
                      <textarea
                        id="brief"
                        rows={5}
                        placeholder="Tell us about your project, timeline, and any specific requirements..."
                        {...register('brief')}
                      />
                      {errors.brief && <span className={styles.errorMsg}>{errors.brief.message}</span>}
                    </div>

                    <button
                      type="submit"
                      className={styles.submitBtn}
                      disabled={status === 'loading'}
                      id="submit-contact-form"
                    >
                      {status === 'loading' ? (
                        <span className={styles.loadingDots}>
                          <span /><span /><span />
                        </span>
                      ) : (
                        'Send Message →'
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom Strip */}
      <div className={styles.bottomStrip}>
        <div className="container">
          <p>🏢 Offices in Chennai &amp; Uttarakhand &nbsp;—&nbsp; Serving Pan-India</p>
        </div>
      </div>
    </div>
  );
}
