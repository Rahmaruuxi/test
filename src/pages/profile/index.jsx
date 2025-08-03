import React, { useState, useRef } from "react";
import { useSelector } from "react-redux";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Avatar } from "../../components/ui/avatar";
import { useNavigate } from "react-router-dom";
import { useUploadProfilePictureMutation } from "../../redux/api/profileApi";
import { useDispatch } from "react-redux";
import { updateUser } from "../../redux/userSlice";
import ProfileUploadModal from "../../components/ProfileUploadModal";

const Profile = () => {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  
  const [uploadProfilePicture] = useUploadProfilePictureMutation();

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleProfileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }

      setSelectedFile(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target.result);
        setIsModalOpen(true); // Open modal when file is selected
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("profilePicture", selectedFile);

      const result = await uploadProfilePicture(formData).unwrap();
      
      // Update user state with new profile picture
      dispatch(updateUser({ profilePicture: result.profilePicture }));

      // Reset form
      setSelectedFile(null);
      setPreviewUrl(null);
      setIsModalOpen(false);
      setUploadSuccess(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      // Show success state briefly
      setUploadSuccess(true);
      setTimeout(() => {
        setUploadSuccess(false);
        setIsModalOpen(false);
      }, 1500);
    } catch (error) {
      console.error("Upload failed:", error);
      // Error handled silently - user can try again
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setIsModalOpen(false);
    setUploadSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedFile(null);
    setPreviewUrl(null);
    setUploadSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 py-8 pb-20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-indigo-300/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-200/30 to-indigo-300/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-indigo-300/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-3 animate-fade-in">
              Profile
            </h1>
            <p className="text-lg text-gray-600 font-medium">Manage your account information</p>
          </div>

          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg rounded-2xl overflow-hidden transform hover:scale-[1.01] transition-all duration-500">
            <CardHeader className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white pb-6">
              <CardTitle className="text-2xl font-bold text-center">Account Information</CardTitle>
              <CardDescription className="text-blue-100 text-center text-base">
                Your personal details and account settings
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col items-center justify-center text-center">
                {/* Hidden File Input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {/* Profile Summary */}
                <div className="mx-auto mb-6 relative group">
                  {user.profilePicture ? (
                    <div className="relative">
                      <img
                        src={`http://localhost:5000${user.profilePicture}`}
                        alt="Profile"
                        className="h-20 w-20 rounded-full border-3 border-white shadow-xl transform group-hover:scale-105 transition-transform duration-300 object-cover cursor-pointer"
                        style={{ display: 'block', visibility: 'visible', opacity: 1, zIndex: 10, position: 'relative' }}
                        onClick={handleProfileClick}
                        title="Click to change profile picture"
                      />
                      {/* Fallback Avatar (hidden by default) */}
                      <Avatar 
                        className="fallback-avatar h-20 w-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-xl font-bold relative z-10 border-3 border-white transform group-hover:scale-105 transition-transform duration-300 cursor-pointer hidden"
                        onClick={handleProfileClick}
                        title="Click to change profile picture"
                      >
                        {getInitials(user.name)}
                      </Avatar>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-full transition-all duration-300 flex items-center justify-center pointer-events-none">
                        <svg className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                      <Avatar 
                        className="h-20 w-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-xl font-bold relative z-10 border-3 border-white transform group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                        onClick={handleProfileClick}
                        title="Click to add profile picture"
                      >
                        {getInitials(user.name)}
                      </Avatar>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-full transition-all duration-300 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile Upload Modal */}
                <ProfileUploadModal
                  isOpen={isModalOpen}
                  onClose={handleCloseModal}
                  previewUrl={previewUrl}
                  onUpload={handleUpload}
                  onCancel={handleCancel}
                  isUploading={isUploading}
                  uploadSuccess={uploadSuccess}
                />
                
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {user.name}
                </h3>
                <p className="text-gray-600 mb-6 text-lg font-medium">{user.email}</p>
                
                {/* Member Since with Icon - Clean Design */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">Member Since</p>
                    <p className="text-lg font-bold text-gray-800">2024</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    variant="outline"
                    onClick={() => navigate("/shop")}
                    className="flex-1 sm:flex-none h-10 text-base font-semibold border-2 border-blue-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 rounded-lg px-6"
                  >
                    🛍️ Continue Shopping
                  </Button>
                  {user.role === "admin" && (
                    <Button
                      onClick={() => navigate("/dashboard")}
                      className="flex-1 sm:flex-none h-10 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 px-6"
                    >
                      🎛️ Go to Dashboard
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Profile; 