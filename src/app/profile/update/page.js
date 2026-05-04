"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Input } from "@heroui/react";
import { User, Link as LinkIcon, ArrowLeft, Check } from "lucide-react";
import toast from "react-hot-toast";

export default function UpdateProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("John Doe");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200");
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState(imageUrl);

  const handleImageUrlChange = (e) => {
    setImageUrl(e.target.value);
    setPreview(e.target.value);
  };

  const handleUpdate = () => {
    setIsLoading(true);
    // Placeholder — will use BetterAuth updateUser() here
    setTimeout(() => {
      toast.success("Profile updated successfully!");
      setIsLoading(false);
      router.push("/profile");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-100 bg-[#FAFAFA] px-6 py-4">
        <div className="container mx-auto max-w-xl">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Profile
          </button>
        </div>
      </div>

      <div className="container mx-auto max-w-xl px-6 py-16">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-clash font-semibold tracking-tight mb-2">Update Profile</h1>
          <p className="text-gray-500 text-sm">Change your name or profile photo below.</p>
        </div>

        {/* Avatar Preview */}
        <div className="flex justify-center mb-10">
          <div className="relative">
            <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-[#C8F400] shadow-lg shadow-[#C8F400]/30">
              {preview ? (
                <Image
                  src={preview}
                  alt="Preview"
                  fill
                  className="object-cover"
                  unoptimized
                  onError={() => setPreview("")}
                />
              ) : (
                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                  <User className="w-12 h-12 text-gray-300" />
                </div>
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#C8F400] flex items-center justify-center shadow-sm">
              <User className="w-3.5 h-3.5 text-black" />
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-[#FAFAFA] border border-gray-100 rounded-3xl p-8 flex flex-col gap-5">
          <Input
            type="text"
            label="Full Name"
            placeholder="Enter your name"
            variant="faded"
            radius="lg"
            startContent={<User className="w-4 h-4 text-gray-400" />}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="url"
            label="Photo URL"
            placeholder="https://example.com/your-photo.png"
            variant="faded"
            radius="lg"
            startContent={<LinkIcon className="w-4 h-4 text-gray-400" />}
            value={imageUrl}
            onChange={handleImageUrlChange}
          />

          <button
            onClick={handleUpdate}
            disabled={isLoading}
            className="w-full mt-4 py-4 rounded-full bg-[#C8F400] text-black font-semibold text-sm hover:bg-[#b0d600] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Updating...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Save Changes
              </span>
            )}
          </button>

          <button
            onClick={() => router.push("/profile")}
            className="w-full py-3 rounded-full border border-gray-200 text-gray-500 text-sm font-medium hover:border-black hover:text-black transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
