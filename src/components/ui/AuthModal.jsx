import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineX, HiEye, HiEyeOff } from 'react-icons/hi';
import Button from './Button';
import Input from './Input';
import clsx from 'clsx';

function PasswordStrength({ password }) {
  const getStrength = (pass) => {
    let score = 0;
    if (!pass) return { score: 0, label: 'None', color: 'bg-gray-200' };
    if (pass.length > 7) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    switch (score) {
      case 0:
      case 1:
        return { score: 1, label: 'Weak', color: 'bg-red-400' };
      case 2:
        return { score: 2, label: 'Fair', color: 'bg-yellow-400' };
      case 3:
        return { score: 3, label: 'Good', color: 'bg-blue-400' };
      case 4:
        return { score: 4, label: 'Strong', color: 'bg-green-500' };
      default:
        return { score: 0, label: 'None', color: 'bg-gray-200' };
    }
  };

  const strength = getStrength(password);

  return (
    <div className="mt-2 w-full">
      <div className="flex items-center justify-between text-xs text-[#4f5665] mb-1">
        <span>Password strength:</span>
        <span className={clsx("font-medium", {
          'text-red-500': strength.score === 1,
          'text-yellow-500': strength.score === 2,
          'text-blue-500': strength.score === 3,
          'text-green-500': strength.score === 4,
          'text-gray-400': strength.score === 0,
        })}>{strength.label}</span>
      </div>
      <div className="flex gap-1 h-1.5 w-full rounded-full overflow-hidden bg-gray-100">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={clsx(
              "flex-1 h-full transition-colors duration-300",
              level <= strength.score ? strength.color : "bg-gray-200"
            )}
          />
        ))}
      </div>
    </div>
  );
}

function AuthModalContent({ initialType, onClose }) {
  const [type, setType] = useState(initialType);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Form States
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === 'signup' && password !== confirmPassword) {
      return; // prevent submit if not matching
    }
    // Simulate auth action
    console.log(`Submitting ${type}...`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#0b132a]/60 backdrop-blur-sm"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-md overflow-hidden rounded-[24px] bg-white p-8 shadow-button z-10"
      >
        <button
          onClick={onClose}
          type="button"
          className="absolute right-6 top-6 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-[#f53838]"
        >
          <HiOutlineX className="text-xl" />
        </button>

        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-[#0b132a]">
            {type === 'signin' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="mt-2 text-sm text-[#4f5665]">
            {type === 'signin'
              ? 'Sign in to access your LaslesVPN account.'
              : 'Join LaslesVPN for secure, fast browsing.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {type === 'signup' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <label className="mb-1 block text-sm font-medium text-[#0b132a]">Full Name</label>
              <Input type="text" placeholder="John Doe" required={type === 'signup'} />
            </motion.div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-[#0b132a]">Email Address</label>
            <Input type="email" placeholder="you@example.com" required />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#0b132a]">Password</label>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[10px] p-1 text-gray-400 hover:text-primary"
              >
                {showPassword ? <HiEyeOff className="text-lg" /> : <HiEye className="text-lg" />}
              </button>
            </div>
            {type === 'signup' && <PasswordStrength password={password} />}
          </div>

          {type === 'signup' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-1">
                <label className="mb-1 block text-sm font-medium text-[#0b132a]">Confirm Password</label>
                <div className="relative">
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    required={type === 'signup'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pr-10"
                    error={
                      confirmPassword && password !== confirmPassword
                        ? 'Passwords do not match'
                        : ''
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-[10px] p-1 text-gray-400 hover:text-primary"
                  >
                    {showConfirmPassword ? <HiEyeOff className="text-lg" /> : <HiEye className="text-lg" />}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {type === 'signin' && (
            <div className="flex justify-end">
              <a href="#" className="text-sm font-medium text-primary hover:underline">
                Forgot Password?
              </a>
            </div>
          )}

          <Button type="submit" className="mt-2 w-full rounded-[10px]">
            {type === 'signin' ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-[#4f5665]">
          {type === 'signin' ? (
            <>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setType('signup')}
                className="font-medium text-primary hover:underline focus:outline-none"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setType('signin')}
                className="font-medium text-primary hover:underline focus:outline-none"
              >
                Sign In
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function AuthModal({ isOpen, initialType, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <AuthModalContent key="auth-modal" initialType={initialType} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}
