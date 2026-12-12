import React from 'react';
import { motion } from 'framer-motion';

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
          className="text-center mb-16"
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
          className="max-w-4xl mx-auto px-4 mb-16"
        >
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-xl border border-white/50 text-center relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100/50 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-100/50 rounded-full translate-y-16 -translate-x-16 blur-2xl"></div>

            <div className="relative z-10">
              <div className="max-w-2xl mx-auto mb-8 space-y-6 whitespace-pre-line">
                <p className="text-lg text-gray-600 leading-relaxed">
                  Hello everyone. We now have uploaded all the videos regarding the wedding on our youtube so you can access and view it anytime you want🫶🏻
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Almost 10 months into the wedding, just want to share a big Thank you once again to all of you for being the life of the celebrations and making our moment super memorable🫶🏻🧿🥰
                </p>
              </div>

              <p className="mb-8">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-pink-600 hover:text-purple-600 font-medium break-all transition-colors"
                >
                  https://www.youtube.com/@meetwedshetvi
                </a>
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  Watch the Wedding Videos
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
