// pages/404.tsx
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Brain, ArrowLeft, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <>
      <Head><title>404 — Page Not Found | ShivMind AI</title></Head>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-lg"
        >
          {/* Animated brain icon */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex justify-center mb-8"
          >
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
              <Brain className="w-12 h-12 text-indigo-500" />
            </div>
          </motion.div>

          {/* Error number */}
          <h1 className="text-8xl font-display font-bold gradient-text mb-4">404</h1>
          <h2 className="text-2xl font-display font-semibold text-slate-800 mb-3">
            This page doesn't exist
          </h2>
          <p className="text-slate-500 text-base mb-10 leading-relaxed">
            The page you're looking for may have been moved, deleted, or never existed.
            Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-indigo-200 transition-all text-sm"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 text-slate-600 font-semibold px-6 py-3 rounded-xl border border-slate-200 hover:border-indigo-200 hover:text-indigo-600 transition-all text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
}
