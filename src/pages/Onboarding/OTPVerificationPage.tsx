// src/pages/Onboarding/OTPVerificationPage.tsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/sonner';
import axios from 'axios';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react';

export default function OTPVerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  const password = location.state?.password || '';

  if (!email || !password) {
    toast.error('Session expired. Please login again.');
    navigate('/login');
    return null;
  }

  const businessType = localStorage.getItem('businessType') || 'bpo';

  const config = {
    bpo: { title: 'BPO Manager', from: 'from-blue-600', to: 'to-indigo-600', bg: 'from-blue-50 via-white to-indigo-50' },
    estore: { title: 'E-Store Pro', from: 'from-purple-600', to: 'to-pink-600', bg: 'from-purple-50 via-white to-pink-50' },
    consultancy: { title: 'Consultancy Hub', from: 'from-green-600', to: 'to-emerald-600', bg: 'from-green-50 via-white to-emerald-50' },
    shipment: { title: 'Shipment Manager', from: 'from-orange-600', to: 'to-red-600', bg: 'from-orange-50 via-white to-red-50' },
  };

  const current = config[businessType as keyof typeof config] || config.bpo;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== 6) {
      toast.error('Please enter complete 6-digit code');
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post('/auth/verify-otp', {
        email,
        otp: code,
      });

      localStorage.setItem('token', res.data.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;

      toast.success('Login successful! Welcome back 👋');

      // Role check (case insensitive)
      const role = res.data.user?.role?.toLowerCase?.() || '';

      if (role === 'shipment') {
        navigate('/dashboard/shipment', { replace: true });
      } else {
        // admin, hr, sales, accountant — sab yahan
        navigate('/campaign-selection', { replace: true });
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Invalid or expired OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      const res = await axios.post('/auth/login', {
        email,
        password,
      });

      if (res.data.requires2FA) {
        toast.success('New OTP sent to your email!');
        setOtp(['', '', '', '', '', '']); // Clear inputs
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${current.bg} flex items-center justify-center p-6`}>
      <Card className="w-full max-w-md shadow-2xl bg-white/95 backdrop-blur border-border/50">
        <div className="p-10">
          <button
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Login
          </button>

          <div className="text-center mb-10">
            <div className={`inline-flex p-6 rounded-3xl bg-gradient-to-br ${current.from} ${current.to} text-white mb-8 shadow-2xl`}>
              <Mail className="h-14 w-14" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Verify Your Email</h1>
            <p className="text-lg text-gray-600 mt-3">
              Enter the 6-digit code sent to<br />
              <span className="font-semibold">{email}</span>
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex justify-center gap-3 sm:gap-4">
              {otp.map((digit, index) => (
                <Input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-12 sm:w-14 h-12 sm:h-14 text-center text-2xl font-bold border-2 focus:border-primary focus:ring-0"
                  disabled={loading || resending}
                />
              ))}
            </div>

            <Button
              onClick={handleVerify}
              size="lg"
              className={`w-full h-12 text-lg font-semibold bg-gradient-to-r ${current.from} ${current.to} hover:opacity-90 text-white shadow-lg transition-all`}
              disabled={loading || resending}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify & Continue'
              )}
            </Button>

            <div className="text-center text-sm">
              <p className="text-gray-600">
                Didn't receive the code?{' '}
                <button
                  onClick={handleResend}
                  className={`text-primary font-medium hover:underline ${resending || loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={resending || loading}
                >
                  {resending ? 'Resending...' : 'Resend OTP'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}