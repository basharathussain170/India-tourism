// frontend/src/components/filters/FilterBar.jsx - ENHANCED
// ============================================
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ChevronDown, Sparkles } from 'lucide-react';
import { INDIAN_STATES, SORT_OPTIONS } from '../../utils/constants';

const FilterBar = ({ onFilterChange, filters }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    onFilterChange({ search: value });
  };

  const handleStateChange = (e) => {
    onFilterChange({ state: e.target.value, district: '' });
  };

  const handleSortChange = (e) => {
    onFilterChange({ sort: e.target.value });
  };

  const clearFilters = () => {
    setSearchInput('');
    onFilterChange({ state: '', district: '', search: '' });
  };

  const activeFiltersCount = [filters.state, filters.district, filters.search].filter(Boolean).length;

  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass rounded-2xl shadow-2xl p-6 relative overflow-hidden"
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle, #ea580c 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Bar with Glow Effect */}
          <div className="flex-1 relative">
            <motion.div
              animate={{
                boxShadow: isFocused 
                  ? '0 0 30px rgba(234, 88, 12, 0.3)' 
                  : '0 0 0px rgba(234, 88, 12, 0)'
              }}
              className="relative rounded-xl overflow-hidden"
            >
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-600 w-5 h-5 z-10" />
              <input
                type="text"
                placeholder="Search magical destinations..."
                value={searchInput}
                onChange={handleSearchChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-200 transition-all duration-300 bg-white"
              />
              
              {/* Clear Search */}
              {searchInput && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  onClick={() => {
                    setSearchInput('');
                    onFilterChange({ search: '' });
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              )}
            </motion.div>
          </div>

          {/* Filter Toggle Button */}
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold shadow-lg"
              >
                {activeFiltersCount}
              </motion.span>
            )}
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </div>

        {/* Expanded Filters with Slide Animation */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* State Filter with Icon */}
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {/* block   remove from here */}
                    <label className=" text-sm font-semibold text-gray-700 mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-orange-600" />
                      Select State
                    </label>
                    <select
                      value={filters.state}
                      onChange={handleStateChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all duration-300 bg-white cursor-pointer hover:border-orange-300"
                    >
                      <option value="">All States</option>
                      {INDIAN_STATES.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </motion.div>

                  {/* Sort Options */}
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {/* //block remove from here */}

                    <label className=" text-sm font-semibold text-gray-700 mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-orange-600" />
                      Sort By
                    </label>
                    <select
                      value={filters.sort}
                      onChange={handleSortChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all duration-300 bg-white cursor-pointer hover:border-orange-300"
                    >
                      {SORT_OPTIONS.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </motion.div>

                  {/* Clear Filters */}
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-end"
                  >
                    <motion.button
                      onClick={clearFilters}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-red-100 text-red-600 rounded-xl font-semibold hover:bg-red-200 transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <X className="w-5 h-5" />
                      <span>Clear All Filters</span>
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default FilterBar;