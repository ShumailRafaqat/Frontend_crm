// src/components/layout/Header.tsx
import { Search, LogOut, Key, User as UserIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const BASE_URL = 'http://localhost:5000';

export function Header() {
  const { user, logout } = useAuth();

  const profilePicUrl = user?.profilePicture 
    ? `${BASE_URL}${user.profilePicture}` 
    : null;

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 shadow-md">
      {/* Left - Search */}
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" />
          <Input
            placeholder="Search anything..."
            className="w-80 pl-10 pr-4 py-2 bg-muted/30 border-border/50 rounded-full text-sm focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary/50 transition-all"
          />
        </div>
      </div>

      {/* Right - User Menu (Amazing & Clean) */}
      <div className="flex items-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="group relative flex items-center gap-3 px-4 py-6 rounded-full hover:bg-muted/60 transition-all duration-300"
            >
              {/* Avatar with Glow Effect */}
              <div className="relative">
                <div className="h-11 w-11 rounded-full overflow-hidden ring-4 ring-background shadow-lg group-hover:ring-primary/30 transition-all duration-300">
                  {profilePicUrl ? (
                    <img
                      src={profilePicUrl}
                      alt="Profile"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}

                  {/* Fallback Initials */}
                  <div className={cn(
                    "w-full h-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg",
                    profilePicUrl ? "hidden" : "flex"
                  )}>
                    {user?.fullName ? user.fullName.split(' ').map(n => n[0].toUpperCase()).join('') : 'U'}
                  </div>
                </div>

                {/* Online Indicator */}
                <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-emerald-500 border-3 border-background shadow-md"></span>
              </div>

              {/* Name & Role - Only on larger screens */}
              <div className="hidden lg:block text-left">
                <p className="text-sm font-semibold text-foreground leading-none">
                  {user?.fullName || 'User'}
                </p>
                <p className="text-xs text-muted-foreground capitalize leading-none mt-1">
                  {user?.role || 'User'}
                </p>
              </div>
            </Button>
          </DropdownMenuTrigger>

          {/* Dropdown Menu - Super Clean */}
          <DropdownMenuContent 
            align="end" 
            className="w-64 mt-3 shadow-2xl border border-border/50 rounded-2xl overflow-hidden bg-background/95 backdrop-blur"
          >
            

            <DropdownMenuItem asChild>
              <Link 
                to="/dashboard/user/profile" 
                className="flex items-center gap-4 py-3.5 px-5 hover:bg-muted/60 rounded-lg mx-2 transition-all cursor-pointer"
              >
                <UserIcon className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">My Profile</p>
                  <p className="text-xs text-muted-foreground">View and edit profile</p>
                </div>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem asChild>
              <Link 
                to="/dashboard/user/change-password" 
                className="flex items-center gap-4 py-3.5 px-5 hover:bg-muted/60 rounded-lg mx-2 transition-all cursor-pointer"
              >
                <Key className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-medium">Change Password</p>
                  <p className="text-xs text-muted-foreground">Keep your account secure</p>
                </div>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-2" />

            <DropdownMenuItem
              onClick={logout}
              className="flex items-center gap-4 py-3.5 px-5 text-destructive hover:bg-destructive/10 rounded-lg mx-2 transition-all cursor-pointer"
            >
              <LogOut className="h-5 w-5" />
              <div>
                <p className="font-medium">Logout</p>
                <p className="text-xs text-destructive/80">Sign out of your account</p>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}