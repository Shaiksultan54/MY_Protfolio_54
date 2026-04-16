import React, { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Send, Twitter } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { contactInfo, profile, socialLinks } from '../../data/profile';
import { Button } from '../ui/Button';
import { CardShell } from '../ui/CardShell';
import { SectionHeader } from '../ui/SectionHeader';

type SubmitStatus = 'idle' | 'success' | 'error';

const contactIconMap = {
  email: Mail,
  phone: Phone,
  location: MapPin,
};

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
};

const MIN_SUBMIT_DELAY_MS = 2500;
const SUBMIT_COOLDOWN_SECONDS = 30;

export const Contact: React.FC = () => {
  const { ref, inView } = useScrollAnimation();
  const form = useRef<HTMLFormElement>(null);
  const mountedAtRef = useRef<number>(Date.now());

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;

    const timer = setInterval(() => {
      setCooldownSeconds((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (cooldownSeconds > 0) {
      setSubmitStatus('error');
      setStatusMessage(`Please wait ${cooldownSeconds}s before sending another message.`);
      return;
    }

    if (!form.current) {
      setSubmitStatus('error');
      setStatusMessage('Something went wrong. Please refresh and try again.');
      return;
    }

    const now = Date.now();
    if (now - mountedAtRef.current < MIN_SUBMIT_DELAY_MS) {
      setSubmitStatus('error');
      setStatusMessage('Please take a moment to review your message and try again.');
      return;
    }

    const formData = new FormData(form.current);

    const honeypotValue = (formData.get('company') as string | null)?.trim();
    if (honeypotValue) {
      setSubmitStatus('success');
      setStatusMessage('Thanks! Your message has been received.');
      form.current.reset();
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSubmitStatus('error');
      setStatusMessage('Contact service is temporarily unavailable. Please email me directly.');
      return;
    }

    const formattedTime = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const templateParams = {
      name: (formData.get('from_name') as string) ?? '',
      email: (formData.get('from_email') as string) ?? '',
      subject: (formData.get('subject') as string) ?? '',
      message: (formData.get('message') as string) ?? '',
      time: formattedTime,
    };

    try {
      setIsSubmitting(true);
      setSubmitStatus('idle');
      setStatusMessage('');

      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: templateParams,
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to submit form');
      }

      setSubmitStatus('success');
      setStatusMessage('Message sent successfully. I’ll get back to you soon.');
      form.current.reset();
      setCooldownSeconds(SUBMIT_COOLDOWN_SECONDS);
    } catch {
      setSubmitStatus('error');
      setStatusMessage('Failed to send message right now. Please try again or email me directly.');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitStatus('idle');
        setStatusMessage('');
      }, 4000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <SectionHeader
              title="Let's Connect"
              subtitle="Ready to bring your ideas to life? Let's discuss your next project."
              className="mb-0"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div
              className={`transition-all duration-1000 delay-200 ${
                inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <CardShell className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
                  Send a Message
                </h3>

                <form ref={form} onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="from_name"
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors duration-300"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="from_email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors duration-300"
                      placeholder="Project inquiry"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors duration-300 resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || cooldownSeconds > 0}
                    variant={
                      submitStatus === 'success'
                        ? 'success'
                        : submitStatus === 'error'
                          ? 'danger'
                          : 'primary'
                    }
                    size="lg"
                    className="w-full"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                        <span>Sending...</span>
                      </>
                    ) : cooldownSeconds > 0 ? (
                      <span>Wait {cooldownSeconds}s before next message</span>
                    ) : submitStatus === 'success' ? (
                      <>
                        <span>✓</span>
                        <span>Message Sent</span>
                      </>
                    ) : submitStatus === 'error' ? (
                      <>
                        <span>⚠</span>
                        <span>Try Again</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>

                  <p
                    className={`text-sm ${
                      submitStatus === 'error'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-green-600 dark:text-green-400'
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {statusMessage}
                  </p>
                </form>
              </CardShell>
            </div>

            <div
              className={`transition-all duration-1000 delay-400 ${
                inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
            >
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    {contactInfo.map((info) => {
                      const Icon = contactIconMap[info.type];
                      const isExternal = info.href.startsWith('http');

                      return (
                        <a
                          key={info.label}
                          href={info.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="flex items-center space-x-4 p-4 glass-card hover:scale-[1.02] transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900"
                        >
                          <div className="p-3 bg-cyan-600 text-white rounded-lg group-hover:bg-cyan-700 transition-colors duration-300">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800 dark:text-gray-200">{info.label}</h4>
                            <p className="text-gray-600 dark:text-gray-300">{info.value}</p>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
                    Follow Me
                  </h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social) => {
                      const Icon = socialIconMap[social.icon];
                      const isExternal = social.href.startsWith('http');

                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="p-4 glass-card hover:scale-110 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900"
                          aria-label={social.label}
                        >
                          <Icon className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors duration-300" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                <CardShell className="p-6 bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-900/20 dark:to-purple-900/20">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                    Let's Build Something Amazing Together
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    I'm always excited to work on new projects and help bring innovative ideas to life.
                    Whether you need a website, mobile app, or enterprise solution, I'm here to help.
                  </p>
                  <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="font-medium">{profile.availability}</span>
                  </div>
                </CardShell>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
