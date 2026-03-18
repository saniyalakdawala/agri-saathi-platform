import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useTranslation, SupportedLanguage } from '@/hooks/useTranslation';
import agriculturalHero from '@/assets/agricultural-hero.jpg';

const LanguageSelector = () => {
  const { t, changeLanguage } = useTranslation();
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguage>('en');
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    setIsAnimated(true);
  }, []);

  const languages = [
    { code: 'en' as SupportedLanguage, name: 'English', nativeName: 'English' },
    { code: 'hi' as SupportedLanguage, name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'mr' as SupportedLanguage, name: 'Marathi', nativeName: 'मराठी' },
    { code: 'gu' as SupportedLanguage, name: 'Gujarati', nativeName: 'ગુજરાતી' },
  ];

  const handleContinue = () => {
    changeLanguage(selectedLanguage);
    navigate('/welcome');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${agriculturalHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/60 to-accent/60" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent/20 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent-light/30 rounded-full blur-lg animate-float" style={{ animationDelay: '2s' }} />

      {/* Main Content */}
      <Card className={`glass-card max-w-md w-full transform transition-all duration-1000 ${isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold gradient-text">
              AgriSaathi
            </h1>
            <h2 className="text-xl font-semibold text-foreground">
              {t('selectLanguage')}
            </h2>
            <p className="text-muted-foreground">
              {t('chooseLanguage')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {languages.map((lang, index) => (
              <Button
                key={lang.code}
                variant={selectedLanguage === lang.code ? "default" : "outline"}
                className={`h-16 justify-start p-4 transition-all duration-300 transform hover:scale-105 ${
                  selectedLanguage === lang.code 
                    ? 'bg-gradient-primary text-primary-foreground shadow-float animate-pulse-glow' 
                    : 'glass-button'
                } ${isAnimated ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
                style={{ 
                  transitionDelay: `${index * 100}ms`,
                  animationDelay: `${index * 200}ms`
                }}
                onClick={() => setSelectedLanguage(lang.code)}
              >
                <div className="text-left">
                  <div className="font-semibold">{lang.nativeName}</div>
                  <div className="text-sm opacity-80">{lang.name}</div>
                </div>
              </Button>
            ))}
          </div>

          <Button
            onClick={handleContinue}
            className="w-full h-12 bg-gradient-accent text-accent-foreground hover:shadow-float transform hover:scale-105 transition-all duration-300"
            disabled={!selectedLanguage}
          >
            {t('continue')}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default LanguageSelector;