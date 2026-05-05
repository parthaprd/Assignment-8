"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Input } from "@heroui/react";
import { User, Link as LinkIcon, ArrowLeft, Check } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function UpdateProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [preview, setPreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Pre-fill form with current user data
  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/login");
      return;
    }
    if (session?.user) {
      setName(session.user.name || "");
      setImageUrl(session.user.image || "");
      setPreview(session.user.image || "");
    }
  }, [session, isPending, router]);

  const handleImageUrlChange = (e) => {
    setImageUrl(e.target.value);
    setPreview(e.target.value);
  };

  const handleUpdate = async () => {
    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }
    setIsLoading(true);
    try {
      const { error } = await authClient.updateUser({
        name,
        image: imageUrl || undefined,
      });
      if (error) {
        toast.error(error.message || "Update failed. Please try again.");
      } else {
        toast.success("Profile updated successfully!");
        router.push("/profile");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#C8F400] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session?.user) return null;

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
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Updating...
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                Save Changes
              </>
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
