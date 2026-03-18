import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';
import ScrollAnimation from '@/components/ScrollAnimation';
import { 
  Home, 
  User, 
  Settings, 
  LogOut, 
  Sprout, 
  TrendingUp, 
  MapPin, 
  Calendar,
  Edit,
  Eye
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ChatHistoryItem {
  query: string;
  response: string;
  expanded?: boolean;
}

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [farmDetails, setFarmDetails] = useState<any>(null);
  const [chatHistory, setChatHistory] = useState<ChatHistoryItem[]>([]);

  // Load user and farm details
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('agrisaathi-auth');
    if (!isAuthenticated) {
      navigate('/welcome');
      return;
    }

    const userData = localStorage.getItem('agrisaathi-user');
    const farmData = localStorage.getItem('agrisaathi-farm-details');
    
    if (userData) setUser(JSON.parse(userData));
    if (farmData) setFarmDetails(JSON.parse(farmData));
  }, [navigate]);

  // Fetch chatbot history from backend
  useEffect(() => {
    if (user) {
      fetch(`http://127.0.0.1:8000/chat/history/${user.username}`)
        .then(res => res.json())
        .then((data: ChatHistoryItem[]) => setChatHistory(data))
        .catch(err => console.error(err));
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('agrisaathi-auth');
    localStorage.removeItem('agrisaathi-user');
    localStorage.removeItem('agrisaathi-farm-details');
    toast({
      title: "Logged Out",
      description: "Thank you for using AgriSaathi!",
    });
    navigate('/welcome');
  };

  const quickActions = [
    {
      title: "Get Recommendations",
      description: "AI-powered crop suggestions",
      icon: Sprout,
      color: "bg-gradient-primary",
      action: () => navigate('/recommendations'),
    },
    {
      title: "Update Farm Details",
      description: "Modify your farm information",
      icon: Edit,
      color: "bg-gradient-accent",
      action: () => navigate('/farm-details'),
    },
    {
      title: "View Recommendations",
      description: "See previous suggestions",
      icon: Eye,
      color: "bg-gradient-primary",
      action: () => navigate('/recommendations'),
    },
  ];

  const stats = [
    {
      title: "Farm Size",
      value: farmDetails?.farmSize || "Not set",
      icon: MapPin,
    },
    {
      title: "Soil Type",
      value: farmDetails?.soilType || "Not set",
      icon: Sprout,
    },
    {
      title: "Last Updated",
      value: farmDetails?.date || "Not set",
      icon: Calendar,
    },
  ];

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-glass p-3 md:p-6">
      {/* Header */}
      <div className="glass border-b border-glass-border p-3 md:p-4 mb-6">
        <div className="max-w-full lg:max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0">
          <ScrollAnimation animationType="slideInLeft">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Home className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold gradient-text">AgriSaathi</h1>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Welcome back, {user.name}!
                </p>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animationType="slideInLeft" delay={200}>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <Settings className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="hover:bg-destructive/10 text-destructive group transition-all duration-300"
              >
                <LogOut className="w-4 h-4" />
                <span className="ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Log out
                </span>
              </Button>
            </div>
          </ScrollAnimation>
        </div>
      </div>

      {/* User Info Card */}
      <ScrollAnimation animationType="fadeInUp">
        <Card className="glass-card mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="p-4 bg-gradient-primary rounded-full">
                <User className="w-12 h-12 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold">{t('welcome')}</h2>
                <p className="text-sm md:text-base text-muted-foreground">{t('tagline')}</p>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs md:text-sm text-muted-foreground">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {farmDetails?.city}, {farmDetails?.state}
                  </span>
                  {farmDetails?.farmSize && (
                    <span className="flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {farmDetails.farmSize}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-center w-full md:w-auto">
              <Button
                onClick={() => navigate('/chatbot')}
                className="w-full md:w-auto bg-gradient-to-br from-[#3b2df7] to-[#35d0ef] text-white transform hover:scale-105 gradient-blue transition-all duration-300 py-4 md:py-6 px-6 md:px-8 text-base md:text-xl"
              >
                Open AI Assistant
              </Button>
            </div>
          </div>
        </Card>
      </ScrollAnimation>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-6">
        {stats.map((stat, index) => (
          <ScrollAnimation key={index} animationType="fadeInUp" delay={index * 100}>
            <Card className="glass-card">
              <div className="flex items-center space-x-3 md:space-x-4">
                <div className="p-2 md:p-3 bg-primary/10 rounded-lg">
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">{stat.title}</p>
                  <p className="font-semibold text-sm md:text-base">{stat.value}</p>
                </div>
              </div>
            </Card>
          </ScrollAnimation>
        ))}
      </div>

      {/* Quick Actions */}
      <ScrollAnimation animationType="fadeInUp" delay={400}>
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {quickActions.map((action, index) => (
              <ScrollAnimation key={index} animationType="fadeInUp" delay={500 + index * 100}>
                <Card 
                  className="glass-card cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-float"
                  onClick={action.action}
                >
                  <div className="text-center space-y-3 md:space-y-4">
                    <div className={`w-14 h-14 md:w-16 md:h-16 ${action.color} rounded-full flex items-center justify-center mx-auto`}>
                      <action.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm md:text-base">{action.title}</h4>
                      <p className="text-xs md:text-sm text-muted-foreground">{action.description}</p>
                    </div>
                  </div>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </ScrollAnimation>

      {/* Chatbot Search History */}
      {chatHistory.length > 0 && (
        <ScrollAnimation animationType="fadeInUp" delay={700}>
          <Card className="glass-card mb-6">
            <h3 className="text-lg md:text-xl font-semibold mb-3">Recent Chatbot Searches</h3>
            <ul className="space-y-2 max-h-60 overflow-y-auto">
              {chatHistory.map((chat, i) => (
                <li key={i} className="border-b border-glass-border rounded">
                  <button
                    className="w-full text-left p-2 hover:bg-primary/10 transition rounded flex justify-between items-center"
                    onClick={() => {
                      setChatHistory(prev =>
                        prev.map((c, index) =>
                          index === i ? { ...c, expanded: !c.expanded } : c
                        )
                      );
                    }}
                  >
                    <span>{chat.query}</span>
                    <span className="text-xs text-muted-foreground">
                      {chat.expanded ? '▲' : '▼'}
                    </span>
                  </button>
                  {chat.expanded && (
                    <div className="p-2 bg-primary/5 text-sm text-primary-foreground rounded-b">
                      {chat.response}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        </ScrollAnimation>
      )}

      {/* Farm Setup Prompt */}
      {!farmDetails && (
        <ScrollAnimation animationType="fadeInUp" delay={600}>
          <Card className="glass-card border-accent/20 text-center p-6">
            <div className="space-y-4">
              <div className="p-3 md:p-4 bg-accent/10 rounded-full w-fit mx-auto">
                <Sprout className="w-6 h-6 md:w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-accent text-base md:text-lg">Complete Your Farm Setup</h3>
              <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4">
                Add your farm details to get personalized crop recommendations
              </p>
              <Button
                onClick={() => navigate('/farm-details')}
                className="w-full md:w-auto bg-gradient-accent text-accent-foreground transform hover:scale-105 transition-all duration-300"
              >
                Setup Farm Details
              </Button>
            </div>
          </Card>
        </ScrollAnimation>
      )}
    </div>
  );
};

export default Dashboard;
