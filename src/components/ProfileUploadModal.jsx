import React from "react";
import { Button } from "./ui/button";
import { X } from "lucide-react";

const ProfileUploadModal = ({ 
  isOpen, 
  onClose, 
  previewUrl, 
  onUpload, 
  onCancel, 
  isUploading,
  uploadSuccess
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-in fade-in-0 zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Update Profile Picture</h3>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {previewUrl ? (
            <div className="text-center space-y-6">
              {/* Preview Image */}
              <div className="relative mx-auto w-32 h-32">
                <img
                  src={previewUrl}
                  alt="Profile Preview"
                  className="w-full h-full rounded-full object-cover border-4 border-gray-100 shadow-lg"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Upload Info */}
              <div className="space-y-2">
                <p className="text-gray-600 font-medium">Preview your new profile picture</p>
                <p className="text-sm text-gray-500">Click upload to save this image as your profile picture</p>
              </div>

                             {/* Action Buttons */}
               <div className="flex gap-3 pt-4">
                 <Button
                   onClick={onCancel}
                   variant="outline"
                   className="flex-1 h-12 text-base font-medium border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                   disabled={isUploading}
                 >
                   Cancel
                 </Button>
                 <Button
                   onClick={onUpload}
                   disabled={isUploading}
                   className="flex-1 h-12 text-base font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                 >
                   {isUploading ? (
                     <div className="flex items-center gap-2">
                       <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                       Uploading...
                     </div>
                   ) : uploadSuccess ? (
                     <div className="flex items-center gap-2">
                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                       </svg>
                       Success!
                     </div>
                   ) : (
                     "Upload Picture"
                   )}
                 </Button>
               </div>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <p className="text-gray-600">No image selected</p>
              <Button onClick={onClose} variant="outline">
                Close
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
          <div className="text-xs text-gray-500 text-center">
            <p>Supported formats: JPG, PNG, GIF</p>
            <p>Maximum file size: 5MB</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileUploadModal; 