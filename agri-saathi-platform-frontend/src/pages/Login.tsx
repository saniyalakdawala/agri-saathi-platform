import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';
import ScrollAnimation from '@/components/ScrollAnimation';
import { ArrowLeft, User, Lock } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import axios from 'axios';

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Updated API URL for Render deployment
      const API_URL = 'https://ps-backend-2.onrender.com/auth/login';

      const response = await axios.post(API_URL, {
        username: formData.username,
        password: formData.password,
      });

      const userData = response.data; // { message, username, history }

      // Store user info & auth state in localStorage
      localStorage.setItem('agrisaathi-auth', 'true');
      localStorage.setItem('agrisaathi-user', JSON.stringify({ username: userData.username }));

      toast({
        title: 'Login Successful',
        description: `Welcome back, ${userData.username || 'Farmer'}!`,
      });

      setIsLoading(false);
      navigate('/dashboard'); // redirect to Dashboard after success
    } catch (error: any) {
      console.error('Login failed', error);
      let description = 'Incorrect username or password. Please try again.';
      if (axios.isAxiosError(error) && error.response?.data?.detail) {
        description = error.response.data.detail;
      }
      toast({
        title: 'Login Failed',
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
                  <p className="text-sm text-muted-foreground">{t('login')}</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username */}
                <Label htmlFor="username" className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>{t('username')}</span>
                </Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={formData.username}
                  onChange={handleInputChange}
                  className="glass h-12"
                  placeholder="Enter your username"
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
                  {isLoading ? 'Logging in...' : t('loginButton')}
                </Button>

                {/* Redirect to Signup */}
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">{t('noAccount')}</p>
                  <Link
                    to="/signup"
                    className="text-primary hover:underline font-medium"
                  >
                    {t('signUp')}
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

export default Login;
