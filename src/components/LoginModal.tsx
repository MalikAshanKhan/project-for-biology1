import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#1A0530] rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-[#220A3E] rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Tabs */}
              <div className="flex border-b border-[#220A3E]">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-4 text-sm font-medium transition-colors ${
                    isLogin
                      ? 'text-[#C9A84C] border-b-2 border-[#C9A84C]'
                      : 'text-[#E8E0F0] hover:text-white'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-4 text-sm font-medium transition-colors ${
                    !isLogin
                      ? 'text-[#C9A84C] border-b-2 border-[#C9A84C]'
                      : 'text-[#E8E0F0] hover:text-white'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form */}
              <div className="p-6 space-y-4">
                {!isLogin && (
                  <div>
                    <label className="block text-sm text-[#E8E0F0] mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-[#220A3E] border border-[#2D0F4A] rounded-lg text-white input-focus transition-all"
                      placeholder="Your name"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm text-[#E8E0F0] mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-[#220A3E] border border-[#2D0F4A] rounded-lg text-white input-focus transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#E8E0F0] mb-2">Password</label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 bg-[#220A3E] border border-[#2D0F4A] rounded-lg text-white input-focus transition-all"
                    placeholder="••••••••"
                  />
                </div>

                {!isLogin && (
                  <div>
                    <label className="block text-sm text-[#E8E0F0] mb-2">Confirm Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-[#220A3E] border border-[#2D0F4A] rounded-lg text-white input-focus transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                )}

                <button className="w-full mt-6 py-3 bg-[#C9A84C] hover:bg-[#D4B865] text-[#1A0530] font-semibold rounded-lg transition-colors">
                  {isLogin ? 'Login' : 'Sign Up'}
                </button>

                {isLogin && (
                  <p className="text-center text-sm text-[#E8E0F0] mt-4">
                    Forgot password?{' '}
                    <a href="#" className="text-[#C9A84C] hover:underline">
                      Reset it
                    </a>
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
