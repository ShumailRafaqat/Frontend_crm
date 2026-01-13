// src/pages/Onboarding/BusinessTypeSelection.tsx
import { useNavigate } from 'react-router-dom';
import { Building2, ShoppingCart, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function BusinessTypeSelection() {
  const navigate = useNavigate();

  const handleSelect = (type: 'bpo' | 'estore' | 'consultancy') => {
    localStorage.setItem('businessType', type);
    navigate('/login');
  };

  const options = [
    {
      type: 'bpo',
      title: 'BPO / Call Center',
      description: 'Manage campaigns, employees, attendance, payroll & performance.',
      icon: Building2,
    },
    {
      type: 'estore',
      title: 'E-Store / Online Shop',
      description: 'Inventory, orders, customers, payments & analytics for your store.',
      icon: ShoppingCart,
    },
    {
      type: 'consultancy',
      title: 'Consultancy Firm',
      description: 'Clients, projects, invoices, team tasks & professional reports.',
      icon: Briefcase,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">ProManager</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your business type and get started with powerful management tools
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {options.map((option, index) => (
            <Card
              key={option.type}
              className="group relative overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all duration-500 cursor-pointer transform hover:-translate-y-3 hover:shadow-2xl bg-white"
              style={{ animationDelay: `${index * 150}ms` }}
              onClick={() => handleSelect(option.type as any)}
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <div className="p-10 text-center">
                <div className="inline-flex p-5 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white mb-8 shadow-xl group-hover:scale-110 transition-transform">
                  <option.icon className="h-12 w-12" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {option.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-8">
                  {option.description}
                </p>

                <Button 
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(option.type as any);
                  }}
                >
                  Select This Business
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-20">
          <p className="text-gray-500">
            © 2025 ProManager • Professional Management Suite
          </p>
        </div>
      </div>
    </div>
  );
}