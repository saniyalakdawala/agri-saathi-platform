import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';
import ScrollAnimation from '@/components/ScrollAnimation';
import agriculturalHero from '@/assets/agricultural-hero.jpg';
import { Sprout, TrendingUp, Users, Leaf } from 'lucide-react';

const Welcome = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    setIsAnimated(true);
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('agrisaathi-auth');
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const features = [
    {
      icon: Sprout,
      title: 'Smart Recommendations',
      description: 'AI-powered crop suggestions based on your soil and climate',
    },
    {
      icon: TrendingUp,
      title: 'Yield Optimization',
      description: 'Maximize your harvest with data-driven insights',
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: 'Connect with agricultural experts and fellow farmers',
    },
    {
      icon: Leaf,
      title: 'Sustainable Farming',
      description: 'Eco-friendly practices for long-term soil health',
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${agriculturalHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-primary/50 to-accent/50" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl animate-float" />
      <div
        className="absolute bottom-20 right-10 w-24 h-24 bg-primary-light/30 rounded-full blur-xl animate-float"
        style={{ animationDelay: '1s' }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-20 h-20 bg-accent-light/25 rounded-full blur-lg animate-float"
        style={{ animationDelay: '2s' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full text-center space-y-8">
            <ScrollAnimation animationType="fadeInUp">
              <h1
                className={`text-5xl md:text-6xl font-bold text-white mb-4 transform transition-all duration-1000 ${
                  isAnimated
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
              >
                {t('welcome')}
              </h1>
            </ScrollAnimation>

            <ScrollAnimation animationType="fadeInUp" delay={200}>
              <p
                className={`text-2xl md:text-3xl text-primary-foreground font-medium mb-2 transform transition-all duration-1000 ${
                  isAnimated
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
              >
                {t('tagline')}
              </p>
            </ScrollAnimation>

            <ScrollAnimation animationType="fadeInUp" delay={400}>
              <p
                className={`text-lg text-primary-foreground/90 max-w-2xl mx-auto mb-8 transform transition-all duration-1000 ${
                  isAnimated
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
              >
                {t('subtitle')}
              </p>
            </ScrollAnimation>

            <ScrollAnimation animationType="fadeInUp" delay={600}>
              <div
                className={`flex flex-col sm:flex-row gap-4 justify-center transform transition-all duration-1000 ${
                  isAnimated
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
              >
                <Button
                  onClick={() => navigate('/signup')}
                  className="h-14 px-8 text-lg bg-gradient-hero text-white hover:shadow-float transform hover:scale-105 transition-all duration-300"
                >
                  {t('getStarted')}
                </Button>
                <Button
                  onClick={() => navigate('/login')}
                  variant="outline"
                  className="h-14 px-8 text-lg glass-button border-primary-foreground/30 hover:bg-primary-foreground/10 hover:scale-105 transition-all duration-300"
                >
                  {t('login')}
                </Button>
              </div>
            </ScrollAnimation>
          </div>
        </div>

        {/* Features Section */}
        <div className="p-4 pb-8">
          <div className="max-w-6xl mx-auto">
            {/* Section Heading */}
            <ScrollAnimation animationType="fadeInUp" delay={600}>
              <div className="text-center mb-12">
                <div className="flex justify-center mb-4">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white text-foreground">
                  Why Choose AgriSaathi?
                </h2>
                <p className="text-lg text-muted-foreground text-white mt-2">
                  Transform your farming with intelligent recommendations and
                  expert guidance
                </p>
              </div>
            </ScrollAnimation>

            {/* Features Grid */}
            <ScrollAnimation animationType="fadeInUp" delay={800}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {features.map((feature, index) => (
                  <ScrollAnimation
                    key={index}
                    animationType="fadeInUp"
                    delay={1000 + index * 100}
                  >
                    <Card className="glass-card text-center p-4 h-full transform hover:scale-105 transition-all duration-300 hover:bg-primary-foreground/10">
                      <div className="flex flex-col items-center space-y-3">
                        <div className="p-3 bg-gradient-primary rounded-full">
                          <feature.icon className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <h3 className="font-semibold text-foreground">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground text-center">
                          {feature.description}
                        </p>
                      </div>
                    </Card>
                  </ScrollAnimation>
                ))}
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
