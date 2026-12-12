import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../assets/videos/wedding-hero.jpg';

const youtubeUrl = 'https://www.youtube.com/@meetwedshetvi';

const Videos = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-pink-50 to-purple-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-800 mb-6">
            Wedding Videos
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Relive our celebrations on YouTube
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto px-2 sm:px-4 mb-16"
        >
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl border border-white/50 text-center relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100/50 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-100/50 rounded-full translate-y-16 -translate-x-16 blur-2xl"></div>

            <div className="relative z-10">
              <div className="rounded-2xl overflow-hidden shadow-lg mb-8">
                <img
                  src={heroImg}
                  alt="Meet and Hetvi on their wedding day"
                  className="w-full h-auto object-cover max-h-[70vh] sm:max-h-[560px]"
                  loading="eager"
                />
              </div>

              <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto mb-8">
                Sit back and relive it all: every event, every ritual, and the wedding of Meet &amp; Hetvi. 🤍
              </p>

              <div className="flex justify-center">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  Watch Wedding Videos
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Videos;
