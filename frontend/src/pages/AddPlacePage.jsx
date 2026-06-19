// frontend/src/pages/AddPlacePage.jsx - WITH FILE UPLOAD
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, X, Upload, Link as LinkIcon, Trash2, Image as ImageIcon, Loader as LoaderIcon } from 'lucide-react';
import { INDIAN_STATES } from '../utils/constants';
import api from '../services/api';

const AddPlacePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [uploadMode, setUploadMode] = useState('url'); // 'url' or 'file'
  const [formData, setFormData] = useState({
    name: '',
    state: '',
    district: '',
    lat: '',
    lng: '',
    description: ''
  });
  const [imageUrls, setImageUrls] = useState(['', '', '', '']);
  const [imageFiles, setImageFiles] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [uploadingImages, setUploadingImages] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUrlChange = (index, value) => {
    const newUrls = [...imageUrls];
    newUrls[index] = value;
    setImageUrls(newUrls);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length + imageFiles.length > 10) {
      alert('Maximum 10 images allowed');
      return;
    }

    // Create preview URLs
    const previews = files.map(file => URL.createObjectURL(file));
    setPreviewImages([...previewImages, ...previews]);
    setImageFiles([...imageFiles, ...files]);
  };

  const removeFile = (index) => {
    const newFiles = imageFiles.filter((_, i) => i !== index);
    const newPreviews = previewImages.filter((_, i) => i !== index);
    setImageFiles(newFiles);
    setPreviewImages(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    let finalImages = [];
    
    if (uploadMode === 'url') {
      const validUrls = imageUrls.filter(url => url.trim() !== '');
      if (validUrls.length < 4) {
        alert('Please provide at least 4 image URLs');
        return;
      }
      finalImages = validUrls;
    } else {
      if (imageFiles.length < 4) {
        alert('Please upload at least 4 images');
        return;
      }
    }

    if (formData.description.length < 50) {
      alert('Description must be at least 50 characters');
      return;
    }

    setLoading(true);

    try {
      let imagesToSave = [];

      // Upload files if file mode
      if (uploadMode === 'file' && imageFiles.length > 0) {
        setUploadingImages(true);
        
        // Upload each file
        for (const file of imageFiles) {
          const formData = new FormData();
          formData.append('image', file);
          
          const { data } = await api.post('/places/upload-image', formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          });
          
          imagesToSave.push(data.imageUrl);
        }
        
        setUploadingImages(false);
      } else {
        imagesToSave = finalImages;
      }

      // Create place
      const placeData = {
        ...formData,
        images: imagesToSave,
        location: {
          lat: parseFloat(formData.lat),
          lng: parseFloat(formData.lng)
        }
      };

      await api.post('/places', placeData);
      navigate('/profile');
    } catch (error) {
      console.error('Error creating place:', error);
      alert(error.response?.data?.message || 'Failed to create place');
    } finally {
      setLoading(false);
      setUploadingImages(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-2xl p-8"
        >
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Add New Tourist Place
            </h1>
            <button
              onClick={() => navigate(-1)}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Place Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Place Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition"
                placeholder="e.g., Taj Mahal"
              />
            </div>

            {/* State & District */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  State *
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition"
                >
                  <option value="">Select State</option>
                  {INDIAN_STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  District *
                </label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition"
                  placeholder="e.g., Agra"
                />
              </div>
            </div>

            {/* Location Coordinates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Latitude *
                </label>
                <input
                  type="number"
                  step="any"
                  name="lat"
                  value={formData.lat}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition"
                  placeholder="27.1751"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Longitude *
                </label>
                <input
                  type="number"
                  step="any"
                  name="lng"
                  value={formData.lng}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition"
                  placeholder="78.0421"
                />
              </div>
            </div>

            {/* Image Upload Mode Toggle */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                How do you want to add images? (At least 4 required) *
              </label>
              
              <div className="flex space-x-4 mb-4">
                <motion.button
                  type="button"
                  onClick={() => setUploadMode('url')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 rounded-xl font-semibold transition-all ${
                    uploadMode === 'url'
                      ? 'bg-gradient-to-r from-orange-600 to-pink-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <LinkIcon className="w-5 h-5" />
                  <span>Use Image URLs</span>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => setUploadMode('file')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 rounded-xl font-semibold transition-all ${
                    uploadMode === 'file'
                      ? 'bg-gradient-to-r from-orange-600 to-pink-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Upload className="w-5 h-5" />
                  <span>Upload Files</span>
                </motion.button>
              </div>

              {/* URL Input Mode */}
              <AnimatePresence mode="wait">
                {uploadMode === 'url' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3"
                  >
                    {imageUrls.map((url, index) => (
                      <input
                        key={index}
                        type="url"
                        value={url}
                        onChange={(e) => handleUrlChange(index, e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition"
                        placeholder={`Image URL ${index + 1}`}
                      />
                    ))}
                    <p className="text-sm text-gray-500 italic">
                      💡 Tip: Use Unsplash, Imgur, or your own hosting
                    </p>
                  </motion.div>
                )}

                {/* File Upload Mode */}
                {uploadMode === 'file' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-orange-500 transition">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                        className="hidden"
                        id="file-upload"
                      />
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer flex flex-col items-center"
                      >
                        <Upload className="w-16 h-16 text-orange-600 mb-4" />
                        <p className="text-lg font-semibold text-gray-700 mb-2">
                          Click to upload images
                        </p>
                        <p className="text-sm text-gray-500">
                          PNG, JPG, GIF up to 5MB each
                        </p>
                      </label>
                    </div>

                    {/* Preview Images */}
                    {previewImages.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        {previewImages.map((preview, index) => (
                          <motion.div
                            key={index}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="relative group"
                          >
                            <img
                              src={preview}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-32 object-cover rounded-xl"
                            />
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    <p className="text-sm text-gray-600 mt-3">
                      {imageFiles.length} of 10 images selected (min 4 required)
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description (Min 50 characters) *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="6"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition resize-none"
                placeholder="Describe the place, its history, significance, and why it's worth visiting..."
              />
              <p className={`text-sm mt-2 ${formData.description.length >= 50 ? 'text-green-600' : 'text-gray-500'}`}>
                {formData.description.length} / 50 characters
              </p>
            </div>

            {/* Submit Buttons */}
            <div className="flex justify-end space-x-4 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition font-semibold"
              >
                Cancel
              </button>
              <motion.button
                type="submit"
                disabled={loading || uploadingImages}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-xl hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                {uploadingImages ? (
                  <>
                    <LoaderIcon className="w-5 h-5 animate-spin" />
                    <span>Uploading Images...</span>
                  </>
                ) : loading ? (
                  <>
                    <LoaderIcon className="w-5 h-5 animate-spin" />
                    <span>Adding Place...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>Add Place</span>
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddPlacePage;