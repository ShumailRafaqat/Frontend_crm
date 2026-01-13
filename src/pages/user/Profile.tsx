// src/pages/user/Profile.tsx
import { useState } from 'react';
import { User, Mail, Shield, Building2, Calendar, Camera } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import { toast } from '@/components/ui/sonner';

const BASE_URL = 'http://localhost:5000';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setUploading(true);

    const formData = new FormData();
    formData.append('profilePicture', file);

    try {
      await axios.post('/auth/upload-profile-picture', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await refreshUser();
      toast.success('Profile picture updated! 📸');
      setPreview(null);
    } catch (err) {
      toast.error('Failed to upload picture');
      setPreview(null);
    } finally {
      setUploading(false);
    }
  };

  const profilePicUrl = user?.profilePicture 
    ? `${BASE_URL}${user.profilePicture}` 
    : null;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto py-8 px-6">
        <h1 className="text-3xl font-bold mb-10">My Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Picture Card - Chhota & Pyara */}
          <Card className="md:col-span-1 p-6 text-center shadow-lg">
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden shadow-xl border-4 border-background">
                {profilePicUrl ? (
                  <img
                    src={profilePicUrl}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <User className="h-16 w-16 text-white" />
                  </div>
                )}
              </div>

              {/* Camera Icon - Chhota & Cute */}
              <label className="absolute bottom-2 right-2 cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  className="hidden"
                  disabled={uploading}
                />
                <div className="bg-primary text-primary-foreground rounded-full p-2.5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border-3 border-background">
                  {uploading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-t-transparent" />
                  ) : (
                    <Camera className="h-5 w-5" />
                  )}
                </div>
              </label>
            </div>

            <h2 className="text-xl font-bold mb-2">{user?.fullName || 'User'}</h2>
            <Badge className="text-sm px-3 py-1 capitalize mb-3">
              {user?.role || 'User'}
            </Badge>
            <p className="text-sm text-muted-foreground">BPO Manager</p>
          </Card>

          {/* Account Information */}
          <Card className="md:col-span-2 p-8 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl">Account Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Email Address</p>
                  <p className="font-medium text-lg">{user?.email || 'Not set'}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Shield className="h-6 w-6 text-indigo-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Role</p>
                  <p className="font-medium text-lg capitalize">{user?.role || 'User'}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Building2 className="h-6 w-6 text-purple-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Current Campaign</p>
                  <p className="font-medium text-lg">
                    {user?.selectedCampaign?.name || 'No campaign selected'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Calendar className="h-6 w-6 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Account Created</p>
                  <p className="font-medium text-lg">January 2026</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}