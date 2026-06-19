// frontend/src/components/common/Navbar.jsx - ULTRA MODERN
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  User,
  LogOut,
  Plus,
  Menu,
  X,
  Home,
  Sparkles,
  Crown,
  Heart,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout, isHost } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-2xl shadow-2xl border-b-2 border-orange-500/20"
            : "bg-gradient-to-r from-white via-orange-50/30 to-pink-50/30 shadow-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo - Ultra Interactive */}
            <Link to="/" className="flex items-center space-x-3 group relative">
              {/* Animated Ring */}
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity },
                }}
                className="absolute -inset-3 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-30 blur-xl transition-opacity"
              />

              {/* Logo Icon */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(249, 115, 22, 0.5)",
                      "0 0 40px rgba(236, 72, 153, 0.5)",
                      "0 0 20px rgba(249, 115, 22, 0.5)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 p-2 rounded-2xl"
                >
                  <MapPin className="w-8 h-8 text-white" />
                </motion.div>

                {/* Floating Sparkles */}
                <motion.div
                  animate={{
                    y: [-5, -15, -5],
                    opacity: [0, 1, 0],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-2 -right-2"
                >
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                </motion.div>
              </motion.div>

              {/* Logo Text */}
              <div>
                <motion.span
                  className="text-2xl font-black relative"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.span
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #f97316, #ec4899, #a855f7, #f97316)",
                      backgroundSize: "200% 200%",
                    }}
                    className="bg-clip-text text-transparent"
                  >
                    Incredible India
                  </motion.span>

                  {/* Underline Animation */}
                  <motion.div
                    className="absolute -bottom-1 left-0 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.span>
                <motion.p
                  className="text-xs font-semibold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Explore & Discover ✨
                </motion.p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-2">
              <InteractiveNavLink
                to="/"
                icon={Home}
                label="Home"
                active={isActive("/")}
              />

              {user ? (
                <>
                  {isHost && (
                    <InteractiveNavLink
                      to="/add-place"
                      icon={Plus}
                      label="Add Place"
                      active={isActive("/add-place")}
                      special
                    />
                  )}

                  <UserProfileButton
                    user={user}
                    to="/profile"
                    active={isActive("/profile")}
                  />

                  <LogoutButton onClick={handleLogout} />
                </>
              ) : (
                <>
                  <InteractiveNavLink to="/login" label="Login" />
                  <SignUpButton />
                </>
              )}
            </div>

            {/* Mobile Menu Button - Enhanced */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden relative"
            >
              <motion.div
                animate={{
                  boxShadow: isMenuOpen
                    ? "0 0 20px rgba(249, 115, 22, 0.5)"
                    : "0 0 0px rgba(249, 115, 22, 0)",
                }}
                className="p-2 rounded-xl bg-gradient-to-br from-orange-100 to-pink-100"
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -180, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      exit={{ rotate: 180, scale: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <X className="w-7 h-7 text-orange-600" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 180, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      exit={{ rotate: -180, scale: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <Menu className="w-7 h-7 text-orange-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.button>
          </div>

          {/* Mobile Menu - Enhanced */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="md:hidden overflow-hidden"
              >
                <motion.div
                  className="py-4 space-y-2 border-t-2 border-gradient-to-r from-orange-200 to-pink-200"
                  initial={{ y: -20 }}
                  animate={{ y: 0 }}
                >
                  <MobileNavLink
                    to="/"
                    icon={Home}
                    label="Home"
                    active={isActive("/")}
                    onClick={() => setIsMenuOpen(false)}
                  />

                  {user ? (
                    <>
                      {isHost && (
                        <MobileNavLink
                          to="/add-place"
                          icon={Plus}
                          label="Add Place"
                          active={isActive("/add-place")}
                          onClick={() => setIsMenuOpen(false)}
                          special
                        />
                      )}
                      <MobileNavLink
                        to="/profile"
                        icon={User}
                        label={user.name}
                        active={isActive("/profile")}
                        onClick={() => setIsMenuOpen(false)}
                      />
                      <motion.button
                        onClick={handleLogout}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 transition-all font-semibold"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                      </motion.button>
                    </>
                  ) : (
                    <>
                      <MobileNavLink
                        to="/login"
                        label="Login"
                        onClick={() => setIsMenuOpen(false)}
                      />
                      <motion.div whileTap={{ scale: 0.98 }}>
                        <Link
                          to="/signup"
                          onClick={() => setIsMenuOpen(false)}
                          className="block w-full text-center bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 text-white px-4 py-3 rounded-xl font-bold shadow-lg"
                        >
                          Sign Up
                        </Link>
                      </motion.div>
                    </>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Floating Notification Bar (Optional) */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40"
          >
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-2 rounded-full shadow-2xl text-sm font-semibold flex items-center space-x-2">
              <Heart className="w-4 h-4 animate-pulse" />
              <span>Exploring Incredible India</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Interactive NavLink Component
const InteractiveNavLink = ({ to, icon: Icon, label, active, special }) => (
  <Link to={to}>
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="relative group"
    >
      <motion.div
        className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
          special
            ? "bg-gradient-to-r from-orange-600 to-pink-600 text-white shadow-lg"
            : active
            ? "bg-gradient-to-r from-orange-100 to-pink-100 text-orange-600"
            : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200"
        }`}
        whileHover={{
          boxShadow: special
            ? "0 10px 30px rgba(249, 115, 22, 0.4)"
            : "0 5px 15px rgba(0, 0, 0, 0.1)",
        }}
      >
        {Icon && (
          <motion.div
            animate={special ? { rotate: 360 } : {}}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Icon className="w-5 h-5" />
          </motion.div>
        )}
        <span>{label}</span>

        {special && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4" />
          </motion.div>
        )}
      </motion.div>

      {/* Hover Glow Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-orange-400 to-pink-400 rounded-xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity"
        initial={{ scale: 0.8 }}
        whileHover={{ scale: 1.1 }}
      />
    </motion.div>
  </Link>
);

// User Profile Button
const UserProfileButton = ({ user, to, active }) => (
  <Link to={to}>
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center space-x-3 px-4 py-2 rounded-xl font-semibold transition-all ${
        active
          ? "bg-gradient-to-r from-orange-100 to-pink-100 text-orange-600"
          : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <motion.div
        className="relative"
        whileHover={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <img
          src={user?.avatar || "/images/default-avatar.png"}
          alt={user?.name}
          className="w-8 h-8 rounded-full ring-2 ring-orange-400"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"
        />
      </motion.div>
      <span className="max-w-[100px] truncate">{user?.name}</span>
      {user?.role === "host" && (
        <motion.div
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Crown className="w-4 h-4 text-yellow-500" />
        </motion.div>
      )}
    </motion.div>
  </Link>
);

// Logout Button
const LogoutButton = ({ onClick }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="flex items-center space-x-2 px-4 py-2 rounded-xl text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all font-semibold group"
  >
    <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}>
      <LogOut className="w-5 h-5" />
    </motion.div>
    <span>Logout</span>
  </motion.button>
);

// Sign Up Button
const SignUpButton = () => (
  <Link to="/signup">
    <motion.div
      whileHover={{ scale: 1.05, rotate: [0, -1, 1, 0] }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: [
          "0 0 20px rgba(249, 115, 22, 0.3)",
          "0 0 30px rgba(236, 72, 153, 0.4)",
          "0 0 20px rgba(249, 115, 22, 0.3)",
        ],
      }}
      transition={{
        boxShadow: { duration: 2, repeat: Infinity },
      }}
      className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg"
    >
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ x: "-100%", opacity: 0.3 }}
        whileHover={{
          x: "100%",
          transition: { duration: 0.6 },
        }}
      />
      <span className="relative z-10 flex items-center space-x-2">
        <span>Sign Up</span>
        <motion.span
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
        </motion.span>
      </span>
    </motion.div>
  </Link>
);

// Mobile NavLink
const MobileNavLink = ({ to, icon: Icon, label, active, onClick, special }) => (
  <Link to={to} onClick={onClick}>
    <motion.div
      whileHover={{ x: 5 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-semibold transition-all ${
        special
          ? "bg-gradient-to-r from-orange-600 to-pink-600 text-white"
          : active
          ? "bg-gradient-to-r from-orange-100 to-pink-100 text-orange-600"
          : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      {Icon && <Icon className="w-5 h-5" />}
      <span>{label}</span>
      {active && (
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="ml-auto w-2 h-2 bg-orange-600 rounded-full"
        />
      )}
    </motion.div>
  </Link>
);

export default Navbar;
