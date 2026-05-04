"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Input } from "@heroui/react";
import { Mail, Lock, User, Link as LinkIcon, BookOpen } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // MOCK REGISTRATION LOGIC
    setTimeout(() => {
      if (!name || !email || !password) {
        toast.error("Please fill in all required fields.");
        setIsLoading(false);
        return;
      }
      
      toast.success("Account created successfully!");
      router.push("/login");
    }, 1000);
  };

  const handleGoogleLogin = () => {
    toast("Google Auth will be implemented via BetterAuth.", { icon: "👋" });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6 bg-gray-50/50 py-12">
      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm">
        
        <div className="flex flex-col items-center mb-8">
          <div className="bg-neon text-black p-2.5 rounded-xl mb-4">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-clash font-semibold tracking-tight">Create Account</h1>
          <p className="text-gray-500 text-sm mt-1">Join our digital library today</p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <Input 
            type="text"
            label="Full Name"
            placeholder="John Doe"
            variant="faded"
            radius="lg"
            startContent={<User className="w-4 h-4 text-gray-400" />}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input 
            type="email"
            label="Email Address"
            placeholder="you@example.com"
            variant="faded"
            radius="lg"
            startContent={<Mail className="w-4 h-4 text-gray-400" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input 
            type="url"
            label="Photo URL (Optional)"
            placeholder="https://example.com/avatar.png"
            variant="faded"
            radius="lg"
            startContent={<LinkIcon className="w-4 h-4 text-gray-400" />}
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />
          <Input 
            type="password"
            label="Password"
            placeholder="••••••••"
            variant="faded"
            radius="lg"
            startContent={<Lock className="w-4 h-4 text-gray-400" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <Button 
            type="submit" 
            isLoading={isLoading}
            className="w-full bg-neon text-black font-medium text-base mt-4" 
            radius="full" 
            size="lg"
          >
            Register
          </Button>
        </form>

        <div className="relative flex items-center py-6">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="flex-shrink-0 mx-4 text-gray-400 text-xs">OR</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <Button 
          variant="bordered" 
          size="lg"
          radius="full"
          className="w-full border-gray-200 font-medium" 
          onClick={handleGoogleLogin}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </Button>

        <p className="text-center text-sm text-gray-500 mt-8">
          Already have an account?{" "}
          <Link href="/login" className="text-black font-medium hover:underline">
            Login here
          </Link>
        </p>

      </div>
    </div>
  );
}
