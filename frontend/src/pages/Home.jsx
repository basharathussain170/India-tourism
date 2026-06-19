// frontend/src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FilterBar from "../components/filters/FilterBar";
import TouristGrid from "../components/tourist/TouristGrid";
import InteractiveMap from "../components/map/InteractiveMap";
import { getAllPlaces } from "../services/touristService";
import Loader from "../components/common/Loader";
import {
  MapIcon,
  Grid3x3,
  Sparkles,
  TrendingUp,
  Star,
  MapPin,
} from "lucide-react";

const Home = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    state: '',
    district: '',
    search: '',
    sort: 'popularity',
    lat: null,
    lng: null
  });

  const [viewMode, setViewMode] = useState("grid");
  const [stats, setStats] = useState({ total: 0, states: 0, avgRating: 0 });

  // India-themed background images
  const backgroundImages = [
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920", // Taj Mahal
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1920", // India Gate
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920", // Hawa Mahal
    "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=1920", // Gateway of India
  ];

  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  // Auto-change background every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    getUserLocation();
    fetchPlaces();
  }, []);

  useEffect(() => {
    fetchPlaces();
  }, [filters]);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFilters((prev) => ({
            ...prev,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }));
        },
        (error) => console.log("Location error:", error)
      );
    }
  };

  const fetchPlaces = async () => {
    try {
      setLoading(true);
      const data = await getAllPlaces(filters);
      setPlaces(data.data || []);

      const uniqueStates = [...new Set(data.data?.map((p) => p.state) || [])];
      const avgRating =
        data.data?.reduce((sum, p) => sum + (p.averageRating || 0), 0) /
        (data.data?.length || 1);

      setStats({
        total: data.total || 0,
        states: uniqueStates.length,
        avgRating: avgRating.toFixed(1),
      });
    } catch (error) {
      console.error("Error fetching places:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentBgIndex}
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="fixed inset-0"
          style={{
            backgroundImage: `url(${backgroundImages[currentBgIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(8px) brightness(0.4)",
            zIndex: 0,
          }}
        />
      </AnimatePresence>

      {/* India Flag Colors Overlay - Animated */}
      <div className="fixed inset-0 z-0">
        <motion.div
          animate={{
            background: [
              "linear-gradient(180deg, rgba(255,153,51,0.1) 0%, rgba(255,255,255,0.05) 33%, rgba(19,136,8,0.1) 100%)",
              "linear-gradient(180deg, rgba(255,153,51,0.15) 0%, rgba(255,255,255,0.1) 33%, rgba(19,136,8,0.15) 100%)",
              "linear-gradient(180deg, rgba(255,153,51,0.1) 0%, rgba(255,255,255,0.05) 33%, rgba(19,136,8,0.1) 100%)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-full h-full"
        />
      </div>

      {/* Floating India Elements - Animated */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.random() * 30 - 15, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            {["🪷", "🦚", "🏝️", "🕌", "🏰", "✈️"][i % 6]}
          </motion.div>
        ))}
      </div>

      {/* Dark Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/30 z-[1]" />

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <div className="text-center py-16 px-4">
          {/* Animated Sparkles Icon */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-block mb-8"
          >
            <div className="relative">
              <motion.div
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur-xl"
              />
              <div className="relative bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 p-6 rounded-full">
                <Sparkles className="w-16 h-16 text-white" />
              </div>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="text-5xl md:text-7xl font-black text-white mb-6"
          >
            Discover{" "}
            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #FF9933, #FF6B9D, #C77DFF, #FF9933)",
                backgroundSize: "200% 200%",
              }}
              className="inline-block bg-clip-text text-transparent"
            >
              Incredible India
            </motion.span>
          </motion.h1>

          {/* India Symbol Decoration */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="text-6xl mb-4"
          >
            🇮🇳
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Explore breathtaking destinations, immerse in rich culture, and
            create unforgettable memories
          </motion.p>

          {/* Stats Cards - Styled with Indian Colors */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 mb-12"
          >
            {[
              {
                icon: MapPin,
                value: stats.total,
                label: "Destinations",
                gradient: "from-orange-500 to-orange-600",
              },
              {
                icon: Star,
                value: stats.avgRating,
                label: "Avg Rating",
                gradient: "from-yellow-400 to-yellow-500",
              },
              {
                icon: TrendingUp,
                value: stats.states,
                label: "States",
                gradient: "from-green-500 to-green-600",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{
                  scale: 1.1,
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.3 },
                }}
                className="relative group"
              >
                {/* Glow Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} blur-xl opacity-50 group-hover:opacity-75 transition-opacity rounded-2xl`}
                />

                {/* Card Content */}
                <div className="relative bg-white/10 backdrop-blur-md px-8 py-6 rounded-2xl border border-white/30 shadow-2xl">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <stat.icon className="w-10 h-10 text-white mx-auto mb-3 drop-shadow-lg" />
                  </motion.div>
                  <div className="text-4xl font-bold text-white mb-1 drop-shadow-lg">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-200 font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Filter Bar */}
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <FilterBar onFilterChange={handleFilterChange} filters={filters} />
        </div>

        {/* View Toggle */}
        <div className="max-w-7xl mx-auto px-4 mb-6 flex justify-end space-x-3">
          {[
            { mode: "grid", icon: Grid3x3, label: "Grid View" },
            { mode: "map", icon: MapIcon, label: "Map View" },
          ].map((view) => (
            <motion.button
              key={view.mode}
              onClick={() => setViewMode(view.mode)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                viewMode === view.mode
                  ? "bg-gradient-to-r from-orange-600 to-pink-600 text-white shadow-lg"
                  : "bg-white/10 backdrop-blur-md text-white border border-white/30"
              }`}
            >
              <view.icon className="w-5 h-5" />
              <span className="hidden md:inline">{view.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 pb-12">
          <AnimatePresence mode="wait">
            {loading ? (
              <Loader />
            ) : (
              <motion.div
                key={viewMode}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {viewMode === "grid" ? (
                  <TouristGrid places={places} />
                ) : (
                  <InteractiveMap places={places} />
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!loading && places.length === 0 && (
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-20 text-center border border-white/30">
              <MapPin className="w-24 h-24 text-orange-400 mx-auto mb-6" />
              <p className="text-white text-2xl font-semibold mb-2">
                No tourist places found
              </p>
              <p className="text-gray-300">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.2, rotate: 360 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-orange-600 to-pink-600 text-white p-4 rounded-full shadow-2xl z-50"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <TrendingUp className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default Home;
