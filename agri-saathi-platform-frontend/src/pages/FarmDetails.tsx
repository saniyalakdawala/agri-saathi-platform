import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import ScrollAnimation from '@/components/ScrollAnimation';
import { useTranslation } from '@/hooks/useTranslation';
import { ArrowLeft, ArrowRight, Calendar, Layers, Camera, Ruler, MapPin, Home } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface FarmFormData {
  state: string;
  city: string;
  pincode: string;
  date: string;
  soilType: string;
  farmSize: string;
  cropHistory: string;
  soilImage: File | null;
}

const FarmDetails = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const [formData, setFormData] = useState<FarmFormData>(() => {
    const saved = localStorage.getItem('agrisaathi-farm-details');
    return saved
      ? JSON.parse(saved)
      : { state: '', city: '', pincode: '', date: '', soilType: '', farmSize: '', cropHistory: '', soilImage: null };
  });

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
    'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
    'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const soilTypes = ['alluvial', 'black', 'red', 'laterite', 'desert', 'mountain'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, soilImage: file }));
  };

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  const handlePrevious = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = () => {
    localStorage.setItem('agrisaathi-farm-details', JSON.stringify(formData));
    toast({ title: 'Farm Details Saved', description: 'You can now ask questions in the chatbot.' });
    navigate('/chatbot');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <ScrollAnimation animationType="fadeInUp">
              <h2 className="text-xl font-semibold gradient-text flex items-center">
                <MapPin className="w-5 h-5 mr-2" /> {t('locationInfo')}
              </h2>
            </ScrollAnimation>

            <div className="space-y-2">
              <Label>{t('state')}</Label>
              <Select onValueChange={value => handleSelectChange('state', value)}>
                <SelectTrigger className="glass h-12">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {indianStates.map(state => (
                    <SelectItem key={state} value={state}>{state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>{t('city')}</Label>
              <Input name="city" value={formData.city} onChange={handleInputChange} placeholder="Enter city" className="glass h-12" />
            </div>

            <div className="space-y-2">
              <Label>{t('pincode')}</Label>
              <Input name="pincode" value={formData.pincode} onChange={handleInputChange} placeholder="Enter pincode" className="glass h-12" />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <ScrollAnimation animationType="fadeInUp">
              <h2 className="text-xl font-semibold gradient-text flex items-center">
                <Layers className="w-5 h-5 mr-2" /> {t('soilInfo')}
              </h2>
            </ScrollAnimation>

            <div className="space-y-2">
              <Label className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {t('date')}</Label>
              <Input name="date" type="date" value={formData.date} onChange={handleInputChange} className="glass h-12" />
            </div>

            <div className="space-y-2">
              <Label>{t('soilType')}</Label>
              <Select onValueChange={value => handleSelectChange('soilType', value)}>
                <SelectTrigger className="glass h-12"><SelectValue placeholder="Select soil type" /></SelectTrigger>
                <SelectContent>
                  {soilTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center"><Camera className="w-4 h-4 mr-2" /> {t('soilImage')}</Label>
              <Input type="file" accept="image/*" onChange={handleFileChange} className="glass h-12" />
              {formData.soilImage && <p className="text-sm text-muted-foreground">Selected: {formData.soilImage.name}</p>}
            </div>

            <div className="space-y-2">
              <Label className="flex items-center"><Ruler className="w-4 h-4 mr-2" /> {t('farmSize')}</Label>
              <Input name="farmSize" value={formData.farmSize} onChange={handleInputChange} placeholder="e.g., 2.5 acres" className="glass h-12" />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <ScrollAnimation animationType="fadeInUp">
              <h2 className="text-xl font-semibold gradient-text">Additional Information</h2>
            </ScrollAnimation>

            <div className="space-y-2">
              <Label>{t('cropHistory')}</Label>
              <Textarea name="cropHistory" value={formData.cropHistory} onChange={handleInputChange} placeholder="Previous crops, challenges, etc." className="glass min-h-[120px]" />
            </div>

            <div className="glass-card p-4 bg-accent/10">
              <h3 className="font-medium mb-2">Review Details</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div><strong>State:</strong> {formData.state}</div>
                <div><strong>City:</strong> {formData.city}</div>
                <div><strong>Pincode:</strong> {formData.pincode}</div>
                <div><strong>Soil Type:</strong> {formData.soilType}</div>
                <div><strong>Farm Size:</strong> {formData.farmSize}</div>
                <div><strong>Date:</strong> {formData.date}</div>
              </div>
            </div>
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-glass p-4">
      <div className="max-w-3xl mx-auto">
        <ScrollAnimation animationType="fadeInUp">
          <Card className="glass-card p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}><Home className="w-4 h-4" /></Button>
                <div>
                  <h1 className="text-2xl font-bold gradient-text">AgriSaathi</h1>
                  <p className="text-sm text-muted-foreground">{t('farmDetails')}</p>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">{currentStep} / {totalSteps}</div>
            </div>

            {/* Progress */}
            <div className="w-full bg-muted rounded-full h-2 mb-6">
              <div className="bg-gradient-primary h-2 rounded-full transition-all" style={{ width: `${(currentStep / totalSteps) * 100}%` }} />
            </div>

            {/* Form */}
            <div className="min-h-[400px]">{renderStep()}</div>

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}><ArrowLeft className="w-4 h-4 mr-2" /> Previous</Button>
              {currentStep < totalSteps
                ? <Button onClick={handleNext} className="bg-gradient-primary text-white flex items-center gap-2">Next <ArrowRight className="w-4 h-4" /></Button>
                : <Button onClick={handleSubmit} className="bg-gradient-accent text-white flex items-center gap-2">Submit <ArrowRight className="w-4 h-4" /></Button>
              }
            </div>
          </Card>
        </ScrollAnimation>
      </div>
    </div>
  );
};

export default FarmDetails;
