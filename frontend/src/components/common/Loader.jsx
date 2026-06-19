// frontend/src/components/common/Loader.jsx
// ============================================
// import React from 'react';
// import { motion } from 'framer-motion';

// const Loader = () => {
//   return (
//     <div className="flex items-center justify-center min-h-[400px]">
//       <motion.div
//         className="w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-full"
//         animate={{ rotate: 360 }}
//         transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//       />
//     </div>
//   );
// };

// export default Loader;



// frontend/src/components/common/Loader.jsx - ULTRA ANIMATED
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Heart, Sparkles, Compass, Navigation } from 'lucide-react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Loading Container */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Rotating Rings with Icons */}
        <div className="relative w-64 h-64 mb-8">
          {/* Outer Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-8 border-transparent border-t-orange-500 border-r-pink-500 rounded-full"
          />

          {/* Middle Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 border-8 border-transparent border-t-pink-500 border-l-purple-500 rounded-full"
          />

          {/* Inner Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-8 border-8 border-transparent border-b-orange-500 border-r-pink-500 rounded-full"
          />

          {/* Floating Icons */}
          <div className="absolute inset-0">
            {[
              { Icon: MapPin, angle: 0, color: 'text-orange-500' },
              { Icon: Star, angle: 60, color: 'text-yellow-500' },
              { Icon: Heart, angle: 120, color: 'text-pink-500' },
              { Icon: Sparkles, angle: 180, color: 'text-purple-500' },
              { Icon: Compass, angle: 240, color: 'text-blue-500' },
              { Icon: Navigation, angle: 300, color: 'text-green-500' },
            ].map(({ Icon, angle, color }, index) => (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${angle}deg) translateY(-80px)`,
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                <Icon className={`w-8 h-8 ${color}`} />
              </motion.div>
            ))}
          </div>

          {/* Center Logo */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 360],
            }}
            transition={{
              scale: { duration: 2, repeat: Infinity },
              rotate: { duration: 8, repeat: Infinity, ease: "linear" },
            }}
          >
            <div className="relative">
              {/* Glow Effect */}
              <motion.div
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur-2xl"
              />
              
              {/* Logo */}
              <div className="relative bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 p-6 rounded-full shadow-2xl">
                <MapPin className="w-16 h-16 text-white" />
              </div>

              {/* Orbiting Dots */}
              {[0, 120, 240].map((angle, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.4,
                  }}
                  style={{
                    transformOrigin: '0 0',
                  }}
                >
                  <div
                    className="w-3 h-3 bg-white rounded-full shadow-lg"
                    style={{
                      transform: `rotate(${angle}deg) translateX(60px)`,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Loading Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.h2
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              backgroundImage: 'linear-gradient(90deg, #f97316, #ec4899, #a855f7, #f97316)',
              backgroundSize: '200% 200%',
            }}
            className="text-4xl font-black bg-clip-text text-transparent mb-2"
          >
            Incredible India
          </motion.h2>
          
          <div className="flex items-center justify-center space-x-2">
            <span className="text-xl font-semibold text-gray-700">Loading</span>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{
                  opacity: [0.3, 1, 0.3],
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="w-3 h-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
              />
            ))}
          </div>
        </motion.div>

        {/* Progress Bar */}
        <div className="w-80 h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-1/3 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-full"
          />
        </div>

        {/* Tagline */}
        <motion.p
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-6 text-gray-600 font-medium"
        >
          Discovering amazing destinations...
        </motion.p>

        {/* Floating India Flag */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-8 text-6xl"
        >
          🇮🇳
        </motion.div>

        {/* Fun Facts (Optional) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center max-w-md"
        >
          <motion.p
            animate={{
              opacity: [0.6, 1, 0.6],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-sm text-gray-500 italic"
          >
            "India has 38 UNESCO World Heritage Sites"
          </motion.p>
        </motion.div>
      </div>

      {/* Corner Decorations */}
      {/* Top Left */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity },
        }}
        className="absolute top-10 left-10 w-20 h-20 border-8 border-orange-300 rounded-full opacity-30"
      />

      {/* Top Right */}
      <motion.div
        animate={{
          rotate: -360,
          scale: [1, 1.3, 1],
        }}
        transition={{
          rotate: { duration: 15, repeat: Infinity, ease: "linear" },
          scale: { duration: 2.5, repeat: Infinity },
        }}
        className="absolute top-10 right-10 w-16 h-16 border-8 border-pink-300 rounded-full opacity-30"
      />

      {/* Bottom Left */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.4, 1],
        }}
        transition={{
          rotate: { duration: 18, repeat: Infinity, ease: "linear" },
          scale: { duration: 3, repeat: Infinity },
        }}
        className="absolute bottom-10 left-10 w-24 h-24 border-8 border-purple-300 rounded-full opacity-30"
      />

      {/* Bottom Right */}
      <motion.div
        animate={{
          rotate: -360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 12, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity },
        }}
        className="absolute bottom-10 right-10 w-16 h-16 border-8 border-orange-300 rounded-full opacity-30"
      />
    </div>
  );
};

export default Loader;