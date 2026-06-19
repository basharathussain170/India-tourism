// frontend/src/components/map/InteractiveMap.jsx
// ============================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation } from 'lucide-react';

const InteractiveMap = ({ places }) => {
  const navigate = useNavigate();
  const [hoveredPlace, setHoveredPlace] = useState(null);

  // Simple map representation using India's approximate bounds
  const mapBounds = {
    minLat: 8,
    maxLat: 35,
    minLng: 68,
    maxLng: 97
  };

  const getPosition = (lat, lng) => {
    const x = ((lng - mapBounds.minLng) / (mapBounds.maxLng - mapBounds.minLng)) * 100;
    const y = ((mapBounds.maxLat - lat) / (mapBounds.maxLat - mapBounds.minLat)) * 100;
    return { x, y };
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <div className="relative w-full h-[600px] bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden">
        {/* India Map Background */}
        <div className="absolute inset-0 opacity-30">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <text x="50" y="50" textAnchor="middle" fontSize="40" fill="#000" opacity="0.1">
              🇮🇳
            </text>
          </svg>
        </div>

        {/* Place Markers */}
        {places.map((place) => {
          const pos = getPosition(place.location.lat, place.location.lng);
          
          return (
            <motion.div
              key={place._id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.3 }}
              style={{
                position: 'absolute',
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              className="cursor-pointer z-10"
              onMouseEnter={() => setHoveredPlace(place)}
              onMouseLeave={() => setHoveredPlace(null)}
              onClick={() => navigate(`/place/${place._id}`)}
            >
              <div className="relative">
                <MapPin className="w-8 h-8 text-red-600 filter drop-shadow-lg" fill="currentColor" />
                
                {/* Hover Popup */}
                {hoveredPlace?._id === place._id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-white rounded-lg shadow-xl p-3 pointer-events-none"
                  >
                    <img
                      src={place.images[0]}
                      alt={place.name}
                      className="w-full h-32 object-cover rounded-lg mb-2"
                    />
                    <h4 className="font-semibold text-gray-900 mb-1">{place.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{place.district}, {place.state}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-yellow-600">★ {place.averageRating?.toFixed(1) || '0.0'}</span>
                      {place.distance && (
                        <span className="flex items-center text-gray-600">
                          <Navigation className="w-3 h-3 mr-1" />
                          {place.distance} km
                        </span>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
          <h4 className="font-semibold text-gray-900 mb-2">Map Legend</h4>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-red-600" fill="currentColor" />
            <span>Tourist Places ({places.length})</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">Click markers for details</p>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;