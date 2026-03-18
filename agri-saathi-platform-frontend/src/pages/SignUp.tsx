import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';
import ScrollAnimation from '@/components/ScrollAnimation';
import { ArrowLeft, Mail, Lock, User, Phone } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import axios from 'axios';

const SignUp = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Updated API URL for Render deployment
      const API_URL = 'https://ps-backend-2.onrender.com/auth/register';

      const response = await axios.post(API_URL, {
        username: formData.name,
        password: formData.password,
      });

      const userData = { username: formData.name };

      // Store user info in localStorage
      localStorage.setItem('agrisaathi-user', JSON.stringify(userData));
      localStorage.setItem('agrisaathi-auth', 'true');

      toast({
        title: 'Signup Successful',
        description: `Welcome ${formData.name}! Your account has been created.`,
      });

      setIsLoading(false);
      navigate('/login'); // redirect to login after success
    } catch (error: any) {
      console.error('Signup failed', error);
      let description = 'Signup failed. Please try again.';
      if (axios.isAxiosError(error) && error.response?.data?.detail) {
        description = error.response.data.detail;
      }
      toast({
        title: 'Signup Failed',
        description,
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-glass">
      <div className="w-full max-w-md">
        <ScrollAnimation animationType="fadeInUp">
          <Card className="glass-card">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(-1)}
                  className="p-2 hover:bg-primary/10"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold gradient-text">AgriSaathi</h1>
                  <p className="text-sm text-muted-foreground">{t('signUp')}</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <Label htmlFor="name" className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>{t('name')}</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="glass h-12"
                  placeholder="Your full name"
                />

                {/* Email (optional) */}
                <Label htmlFor="email" className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>{t('email')}</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="glass h-12"
                  placeholder="farmer@example.com"
                />

                {/* Phone (optional) */}
                <Label htmlFor="phone" className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>{t('phone')}</span>
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="glass h-12"
                  placeholder="+91 98765 43210"
                />

                {/* Password */}
                <Label htmlFor="password" className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>{t('password')}</span>
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="glass h-12"
                  placeholder="••••••••"
                />

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-primary text-primary-foreground hover:shadow-float transform hover:scale-105 transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating Account...' : t('signUpButton')}
                </Button>

                {/* Redirect to Login */}
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">{t('hasAccount')}</p>
                  <Link
                    to="/login"
                    className="text-primary hover:underline font-medium"
                  >
                    {t('login')}
                  </Link>
                </div>
              </form>
            </div>
          </Card>
        </ScrollAnimation>
      </div>
    </div>
  );
};

export default SignUp;
