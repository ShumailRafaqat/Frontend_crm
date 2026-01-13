// src/pages/Onboarding/LoginPage.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Building2, ShoppingCart, Briefcase, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { toast } from '@/components/ui/sonner';
import axios from 'axios';

export default function LoginPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const businessType = localStorage.getItem('businessType') || 'bpo';

  const config = {
    bpo: { title: 'BPO Manager', icon: Building2, from: 'from-blue-600', to: 'to-indigo-600', bg: 'from-blue-50 via-white to-indigo-50' },
    estore: { title: 'E-Store Pro', icon: ShoppingCart, from: 'from-purple-600', to: 'to-pink-600', bg: 'from-purple-50 via-white to-pink-50' },
    consultancy: { title: 'Consultancy Hub', icon: Briefcase, from: 'from-green-600', to: 'to-emerald-600', bg: 'from-green-50 via-white to-emerald-50' },
    shipment: { title: 'Shipment Manager', icon: Truck, from: 'from-orange-600', to: 'to-red-600', bg: 'from-orange-50 via-white to-red-50' },
  };

  const current = config[businessType as keyof typeof config] || config.bpo;
  const Icon = current.icon;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post('/auth/login', {
        email: email.trim().toLowerCase(),
        password,
      });

      if (res.data.requires2FA) {
        navigate('/otp-verification', {
          state: {
            email: email.trim().toLowerCase(),
            password: password, // ← Resend OTP ke liye password bhej rahe hain
          },
        });
      }
    } catch (err: any) {
      const message = err.response?.data?.message || 'Invalid email or password';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${current.bg} flex items-center justify-center p-6`}>
      <Card className="w-full max-w-md shadow-2xl bg-white/95 backdrop-blur border-border/50">
        <div className="p-10">
          <div className="text-center mb-10">
            <div className={`inline-flex p-6 rounded-3xl bg-gradient-to-br ${current.from} ${current.to} text-white mb-8 shadow-2xl`}>
              <Icon className="h-14 w-14" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">{current.title}</h1>
            <p className="text-lg text-gray-600 mt-3">Sign in to manage your operations</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-7">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-base font-medium">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 text-base"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-base font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-14 h-12 text-base"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-500 hover:text-gray-700 transition-colors"
                  disabled={loading}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className={`w-full h-12 text-lg font-semibold bg-gradient-to-r ${current.from} ${current.to} hover:opacity-90 text-white shadow-lg`}
              disabled={loading}
            >
              {loading ? 'Sending OTP...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-10 p-6 bg-muted/50 rounded-xl">
           
            <div className="space-y-2 text-sm text-center">
             
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}