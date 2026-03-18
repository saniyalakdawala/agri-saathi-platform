import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/useTranslation';
import ScrollAnimation from '@/components/ScrollAnimation';
import { 
  ArrowLeft, 
  Home, 
  Sprout, 
  TrendingUp, 
  Calendar, 
  Droplets,
  Sun,
  DollarSign,
  Clock,
  Award
} from 'lucide-react';

interface CropRecommendation {
  id: string;
  name: string;
  scientificName: string;
  suitability: number;
  expectedYield: string;
  growingPeriod: string;
  waterRequirement: string;
  profitability: string;
  advantages: string[];
  challenges: string[];
  plantingTime: string;
  harvestTime: string;
}

const Recommendations = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [farmDetails, setFarmDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('agrisaathi-auth');
    if (!isAuthenticated) {
      navigate('/welcome');
      return;
    }

    // Load farm data
    const farmData = localStorage.getItem('agrisaathi-farm-details');
    if (farmData) {
      setFarmDetails(JSON.parse(farmData));
    }

    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, [navigate]);

  // Mock recommendations based on different soil types
  const getRecommendations = (): CropRecommendation[] => {
    const soilType = farmDetails?.soilType || 'alluvial';
    
    const allRecommendations: { [key: string]: CropRecommendation[] } = {
      alluvial: [
        {
          id: '1',
          name: 'Rice (Basmati)',
          scientificName: 'Oryza sativa',
          suitability: 95,
          expectedYield: '40-45 quintals/hectare',
          growingPeriod: '120-150 days',
          waterRequirement: 'High (1200-1500mm)',
          profitability: 'High',
          advantages: ['High market demand', 'Premium pricing', 'Suitable for alluvial soil'],
          challenges: ['Water intensive', 'Pest management required'],
          plantingTime: 'June-July',
          harvestTime: 'October-November',
        },
        {
          id: '2',
          name: 'Wheat',
          scientificName: 'Triticum aestivum',
          suitability: 88,
          expectedYield: '35-40 quintals/hectare',
          growingPeriod: '120-140 days',
          waterRequirement: 'Medium (400-500mm)',
          profitability: 'Medium-High',
          advantages: ['Government support', 'Stable market', 'Lower water requirement'],
          challenges: ['Disease susceptibility', 'Storage requirements'],
          plantingTime: 'November-December',
          harvestTime: 'March-April',
        },
      ],
      black: [
        {
          id: '3',
          name: 'Cotton',
          scientificName: 'Gossypium hirsutum',
          suitability: 92,
          expectedYield: '15-20 quintals/hectare',
          growingPeriod: '180-200 days',
          waterRequirement: 'Medium (600-800mm)',
          profitability: 'High',
          advantages: ['Excellent for black soil', 'High profit margins', 'Industrial demand'],
          challenges: ['Pest management', 'Market price volatility'],
          plantingTime: 'May-June',
          harvestTime: 'December-January',
        },
        {
          id: '4',
          name: 'Soybean',
          scientificName: 'Glycine max',
          suitability: 85,
          expectedYield: '20-25 quintals/hectare',
          growingPeriod: '90-120 days',
          waterRequirement: 'Medium (450-700mm)',
          profitability: 'Medium-High',
          advantages: ['Nitrogen fixation', 'Oil and protein rich', 'Export potential'],
          challenges: ['Weather dependent', 'Processing required'],
          plantingTime: 'June-July',
          harvestTime: 'September-October',
        },
      ],
      red: [
        {
          id: '5',
          name: 'Groundnut',
          scientificName: 'Arachis hypogaea',
          suitability: 90,
          expectedYield: '15-20 quintals/hectare',
          growingPeriod: '100-120 days',
          waterRequirement: 'Medium (500-750mm)',
          profitability: 'High',
          advantages: ['Suitable for red soil', 'Oil production', 'Nitrogen fixation'],
          challenges: ['Aflatoxin risk', 'Post-harvest handling'],
          plantingTime: 'June-July',
          harvestTime: 'September-October',
        },
      ],
    };

    return allRecommendations[soilType] || allRecommendations.alluvial;
  };

  const recommendations = getRecommendations();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-glass flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto"></div>
          <div>
            <h2 className="text-xl font-semibold gradient-text">Analyzing Your Farm</h2>
            <p className="text-muted-foreground">Generating personalized crop recommendations...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-glass">
      {/* Header */}
      <div className="glass border-b border-glass-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <ScrollAnimation animationType="slideInLeft">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-primary/10"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-primary/10"
              >
                <Home className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold gradient-text">{t('recommendations')}</h1>
                <p className="text-sm text-muted-foreground">
                  Based on your farm in {farmDetails?.city}, {farmDetails?.state}
                </p>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Farm Summary */}
        <ScrollAnimation animationType="fadeInUp">
          <Card className="glass-card">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="p-3 bg-primary/10 rounded-lg w-fit mx-auto mb-2">
                  <Sprout className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Soil Type</p>
                <p className="font-semibold capitalize">{farmDetails?.soilType}</p>
              </div>
              <div className="text-center">
                <div className="p-3 bg-accent/10 rounded-lg w-fit mx-auto mb-2">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <p className="text-sm text-muted-foreground">Farm Size</p>
                <p className="font-semibold">{farmDetails?.farmSize}</p>
              </div>
              <div className="text-center">
                <div className="p-3 bg-success/10 rounded-lg w-fit mx-auto mb-2">
                  <Calendar className="w-6 h-6 text-success" />
                </div>
                <p className="text-sm text-muted-foreground">Season</p>
                <p className="font-semibold">Kharif 2024</p>
              </div>
              <div className="text-center">
                <div className="p-3 bg-primary/10 rounded-lg w-fit mx-auto mb-2">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Recommendations</p>
                <p className="font-semibold">{recommendations.length} Crops</p>
              </div>
            </div>
          </Card>
        </ScrollAnimation>

        {/* Recommendations */}
        <div>
          <ScrollAnimation animationType="fadeInUp" delay={200}>
            <h2 className="text-xl font-semibold mb-4">{t('recommendedCrops')}</h2>
          </ScrollAnimation>

          <div className="space-y-6">
            {recommendations.map((crop, index) => (
              <ScrollAnimation key={crop.id} animationType="fadeInUp" delay={300 + index * 100}>
                <Card className="glass-card hover:shadow-float transition-all duration-300">
                  <div className="space-y-4">
                    {/* Crop Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-2xl font-bold text-primary">{crop.name}</h3>
                          <Badge 
                            className={`${crop.suitability >= 90 ? 'bg-success text-success-foreground' : 
                              crop.suitability >= 80 ? 'bg-accent text-accent-foreground' : 
                              'bg-muted text-muted-foreground'
                            }`}
                          >
                            {crop.suitability}% Match
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground italic">{crop.scientificName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-primary">{crop.profitability}</p>
                        <p className="text-sm text-muted-foreground">Profitability</p>
                      </div>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-success" />
                        <div>
                          <p className="text-sm text-muted-foreground">Expected Yield</p>
                          <p className="font-medium">{crop.expectedYield}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Growing Period</p>
                          <p className="font-medium">{crop.growingPeriod}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Droplets className="w-4 h-4 text-blue-500" />
                        <div>
                          <p className="text-sm text-muted-foreground">Water Need</p>
                          <p className="font-medium">{crop.waterRequirement}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Sun className="w-4 h-4 text-accent" />
                        <div>
                          <p className="text-sm text-muted-foreground">Planting Time</p>
                          <p className="font-medium">{crop.plantingTime}</p>
                        </div>
                      </div>
                    </div>

                    {/* Advantages and Challenges */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-success mb-2">Advantages</h4>
                        <ul className="space-y-1">
                          {crop.advantages.map((advantage, idx) => (
                            <li key={idx} className="text-sm flex items-start">
                              <span className="text-success mr-2">•</span>
                              {advantage}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-destructive mb-2">Challenges</h4>
                        <ul className="space-y-1">
                          {crop.challenges.map((challenge, idx) => (
                            <li key={idx} className="text-sm flex items-start">
                              <span className="text-destructive mr-2">•</span>
                              {challenge}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <ScrollAnimation animationType="fadeInUp" delay={800}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/farm-details')}
              variant="outline"
              className="glass-button flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('backToForm')}</span>
            </Button>
            <Button
              onClick={() => navigate('/dashboard')}
              className="bg-gradient-primary text-primary-foreground flex items-center space-x-2 transform hover:scale-105 transition-all duration-300"
            >
              <Home className="w-4 h-4" />
              <span>{t('home')}</span>
            </Button>
          </div>
        </ScrollAnimation>
      </div>
    </div>
  );
};

export default Recommendations;