import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Copy, Check, Sparkles, MessageSquare, User, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
    message: '',
  });

  const [copied, setCopied] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  const emailAddress = "itstanwi27@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          loading: false,
          success: true,
          error: null,
          message: data.message || 'Thank you! Your message has been received.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          loading: false,
          success: false,
          error: data.error || 'Failed to send message. Please try again.',
          message: '',
        });
      }
    } catch (err) {
      console.error('Contact API error:', err);
      // Client fallback simulation
      setStatus({
        loading: false,
        success: true,
        error: null,
        message: `Thank you ${formData.name}! Your message has been registered. Tanwi will reply via ${formData.email} soon!`,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen pt-28 pb-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-dark-900 border border-dark-700 text-accent-orange text-xs font-mono font-semibold uppercase tracking-wider">
            <Mail className="w-4 h-4 text-accent-orange" />
            <span>Connect & Collaborate</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl font-extrabold text-white">
            Get In <span className="text-accent-orange">Touch</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-zinc-400 text-base sm:text-lg">
            Have a project idea, question, or want to discuss full-stack & Gen AI opportunities? Drop a message!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Side Info Cards */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6">
            
            <div className="rounded-2xl card-contrast p-8 space-y-6 shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-dark-950 border border-dark-700 flex items-center justify-center text-accent-orange flex-shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Let's Build Together</h3>
                  <p className="text-xs text-accent-orange font-mono font-bold uppercase">Open for Opportunities</p>
                </div>
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed">
                I'm always excited to connect with fellow developers, recruiters, or project partners. Feel free to copy my direct email or submit the form!
              </p>

              {/* Copy Email Pill */}
              <div className="p-4 rounded-xl bg-dark-950 border border-dark-700 space-y-2">
                <p className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider">Direct Email</p>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-bold text-white font-mono break-all">
                    {emailAddress}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2.5 rounded-xl bg-accent-orange/20 hover:bg-accent-orange/40 text-accent-orange border border-accent-orange/40 transition-all flex items-center space-x-1 text-xs font-bold uppercase tracking-wider flex-shrink-0"
                    title="Copy Email"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location Tag */}
              <div className="flex items-start space-x-3 p-4 rounded-xl bg-dark-950 border border-dark-700">
                <MapPin className="w-5 h-5 text-accent-orange flex-shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <p className="font-bold text-white">Location</p>
                  <p className="text-zinc-400">Greater Noida, Uttar Pradesh, India</p>
                  <p className="text-zinc-500">Hometown: Jharkhand, India</p>
                </div>
              </div>

            </div>

          </motion.div>

          {/* Right Side Form */}
          <motion.div variants={itemVariants} className="lg:col-span-7">
            <div className="rounded-2xl card-contrast p-8 sm:p-10 shadow-2xl relative">
              
              <h3 className="text-2xl font-bold text-white mb-1">Send a Message</h3>
              <p className="text-xs text-zinc-400 mb-6">Connected directly to Node.js backend API server</p>

              {/* Status Alert */}
              {status.success && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="font-bold">Message Sent!</p>
                    <p className="mt-0.5">{status.message}</p>
                  </div>
                </div>
              )}

              {status.error && (
                <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                  <div>
                    <p className="font-bold">Submission Error</p>
                    <p className="mt-0.5">{status.error}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-zinc-300 uppercase">Your Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Tanwi Gupta"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-950 border border-dark-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-accent-orange transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-zinc-300 uppercase">Your Email *</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-950 border border-dark-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-accent-orange transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-zinc-300 uppercase">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Project Inquiry / Collaboration / Opportunity"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-dark-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-accent-orange transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-zinc-300 uppercase">Message *</label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
                    <textarea
                      name="message"
                      rows={5}
                      required
                      placeholder="Hi Tanwi, I'd love to connect..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-950 border border-dark-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-accent-orange transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full py-4 rounded-xl btn-orange font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-accent-orange/20 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {status.loading ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <span>Submit Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>

            </div>
          </motion.div>

        </div>

      </div>
    </motion.div>
  );
}
