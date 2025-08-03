import React, { useState, useRef } from "react";
import { useUploadProfilePictureMutation } from "../redux/api/profileApi";
import { useDispatch } from "react-redux";
import { updateUser } from "../redux/userSlice";
import { Button } from "./ui/button";

const ProfilePictureUpload = ({ currentProfilePicture, onUpdate }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const [uploadProfilePicture] = useUploadProfilePictureMutation();
  const dispatch = useDispatch();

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
      
      // Call parent callback if provided
      if (onUpdate) {
        onUpdate(result.profilePicture);
      }

      // Reset form
      setSelectedFile(null);
      setPreviewUrl(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      alert("Profile picture uploaded successfully!");
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload profile picture. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      {/* File Input - Hidden */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        id="profile-picture-input"
      />

      {/* Preview */}
      {previewUrl && (
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Preview:</p>
          <img
            src={previewUrl}
            alt="Preview"
            className="w-20 h-20 rounded-full mx-auto border-2 border-gray-200 object-cover"
          />
        </div>
      )}

      {/* Action Buttons */}
      {selectedFile && (
        <div className="flex gap-2 justify-center">
          <Button
            onClick={handleUpload}
            disabled={isUploading}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isUploading ? "Uploading..." : "Upload Picture"}
          </Button>
          <Button
            onClick={handleCancel}
            variant="outline"
            disabled={isUploading}
          >
            Cancel
          </Button>
        </div>
      )}

      {/* Instructions */}
      <div className="text-xs text-gray-500 text-center">
        <p>Supported formats: JPG, PNG, GIF</p>
        <p>Maximum file size: 5MB</p>
      </div>
    </div>
  );
};

export default ProfilePictureUpload; 