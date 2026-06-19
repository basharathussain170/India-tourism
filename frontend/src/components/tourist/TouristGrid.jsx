// frontend/src/components/tourist/TouristGrid.jsx
// ============================================
import React from 'react';
import { motion } from 'framer-motion';
import TouristCard from './TouristCard';

const TouristGrid = ({ places }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {places.map(place => (
        <motion.div key={place._id} variants={item}>
          <TouristCard place={place} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TouristGrid;