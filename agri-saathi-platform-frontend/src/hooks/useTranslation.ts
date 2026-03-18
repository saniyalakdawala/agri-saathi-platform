import { useState, useEffect } from 'react';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  en: {
    // Language Selection
    selectLanguage: "Select Your Language",
    chooseLanguage: "Choose your preferred language to continue",
    continue: "Continue",
    
    // Welcome & Home
    welcome: "Welcome to AgriSaathi",
    tagline: "Your AI-powered crop recommendation companion",
    subtitle: "Get smart farming recommendations tailored to your land and conditions",
    getStarted: "Get Started",
    login: "Login",
    signUp: "Sign Up",
    
    // Authentication
    email: "Email",
    password: "Password",
    name: "Full Name",
    phone: "Phone Number",
    forgotPassword: "Forgot Password?",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    loginButton: "Login",
    signUpButton: "Sign Up",
    
    // Farmer Details Form
    farmDetails: "Farm Details",
    personalInfo: "Personal Information",
    locationInfo: "Location Information",
    soilInfo: "Soil Information",
    country: "Country",
    state: "State",
    city: "City",
    pincode: "Pincode",
    date: "Date",
    soilType: "Soil Type",
    soilImage: "Upload Soil Image",
    farmSize: "Farm Size (in acres)",
    cropHistory: "Previous Crop History",
    next: "Next",
    previous: "Previous",
    home: "Home",
    submit: "Get Recommendations",
    
    // Soil Types
    alluvial: "Alluvial Soil",
    black: "Black Soil",
    red: "Red Soil",
    laterite: "Laterite Soil",
    desert: "Desert Soil",
    mountain: "Mountain Soil",
    
    // Recommendations
    recommendations: "Crop Recommendations",
    recommendedCrops: "Recommended Crops for Your Farm",
    backToForm: "Update Details",
    
    // Navigation
    dashboard: "Dashboard",
    profile: "Profile",
    settings: "Settings",
    logout: "Logout",
  },
  hi: {
    // Language Selection
    selectLanguage: "अपनी भाषा चुनें",
    chooseLanguage: "जारी रखने के लिए अपनी पसंदीदा भाषा चुनें",
    continue: "जारी रखें",
    
    // Welcome & Home
    welcome: "AgriSaathi में आपका स्वागत है",
    tagline: "आपका AI-संचालित फसल सिफारिश साथी",
    subtitle: "अपनी भूमि और परिस्थितियों के अनुकूल स्मार्ट कृषि सिफारिशें प्राप्त करें",
    getStarted: "शुरू करें",
    login: "लॉगिन",
    signUp: "साइन अप",
    
    // Authentication
    email: "ईमेल",
    password: "पासवर्ड",
    name: "पूरा नाम",
    phone: "फोन नंबर",
    forgotPassword: "पासवर्ड भूल गए?",
    noAccount: "खाता नहीं है?",
    hasAccount: "पहले से खाता है?",
    loginButton: "लॉगिन",
    signUpButton: "साइन अप",
    
    // Farmer Details Form
    farmDetails: "खेत की जानकारी",
    personalInfo: "व्यक्तिगत जानकारी",
    locationInfo: "स्थान की जानकारी",
    soilInfo: "मिट्टी की जानकारी",
    country: "देश",
    state: "राज्य",
    city: "शहर",
    pincode: "पिनकोड",
    date: "तारीख",
    soilType: "मिट्टी का प्रकार",
    soilImage: "मिट्टी की तस्वीर अपलोड करें",
    farmSize: "खेत का आकार (एकड़ में)",
    cropHistory: "पिछली फसल का इतिहास",
    next: "आगे",
    previous: "पिछला",
    home: "घर",
    submit: "सिफारिशें प्राप्त करें",
    
    // Soil Types
    alluvial: "जलोढ़ मिट्टी",
    black: "काली मिट्टी",
    red: "लाल मिट्टी",
    laterite: "लेटराइट मिट्टी",
    desert: "रेगिस्तानी मिट्टी",
    mountain: "पहाड़ी मिट्टी",
    
    // Recommendations
    recommendations: "फसल सिफारिशें",
    recommendedCrops: "आपके खेत के लिए सुझावित फसलें",
    backToForm: "विवरण अपडेट करें",
    
    // Navigation
    dashboard: "डैशबोर्ड",
    profile: "प्रोफाइल",
    settings: "सेटिंग्स",
    logout: "लॉगआउट",
  },
  mr: {
    // Language Selection
    selectLanguage: "तुमची भाषा निवडा",
    chooseLanguage: "सुरू ठेवण्यासाठी तुमची आवडती भाषा निवडा",
    continue: "सुरू ठेवा",
    
    // Welcome & Home
    welcome: "AgriSaathi मध्ये तुमचे स्वागत आहे",
    tagline: "तुमचा AI-चालित पीक शिफारस साथी",
    subtitle: "तुमच्या जमिनीच्या आणि परिस्थितींच्या अनुकूल स्मार्ट शेती शिफारशी मिळवा",
    getStarted: "सुरुवात करा",
    login: "लॉगिन",
    signUp: "साइन अप",
    
    // Authentication
    email: "ईमेल",
    password: "पासवर्ड",
    name: "पूर्ण नाव",
    phone: "फोन नंबर",
    forgotPassword: "पासवर्ड विसरलात?",
    noAccount: "खाते नाही?",
    hasAccount: "आधीच खाते आहे?",
    loginButton: "लॉगिन",
    signUpButton: "साइन अप",
    
    // Farmer Details Form
    farmDetails: "शेताची माहिती",
    personalInfo: "वैयक्तिक माहिती",
    locationInfo: "स्थानाची माहिती",
    soilInfo: "मातीची माहिती",
    country: "देश",
    state: "राज्य",
    city: "शहर",
    pincode: "पिनकोड",
    date: "तारीख",
    soilType: "मातीचा प्रकार",
    soilImage: "मातीचा फोटो अपलोड करा",
    farmSize: "शेताचा आकार (एकरात)",
    cropHistory: "मागील पिकाचा इतिहास",
    next: "पुढे",
    previous: "मागे",
    home: "घर",
    submit: "शिफारशी मिळवा",
    
    // Soil Types
    alluvial: "गाळाची माती",
    black: "काळी माती",
    red: "लाल माती",
    laterite: "लेटराइट माती",
    desert: "वाळवंटी माती",
    mountain: "डोंगरी माती",
    
    // Recommendations
    recommendations: "पीक शिफारशी",
    recommendedCrops: "तुमच्या शेतासाठी सुचवलेली पिके",
    backToForm: "तपशील अपडेट करा",
    
    // Navigation
    dashboard: "डॅशबोर्ड",
    profile: "प्रोफाइल",
    settings: "सेटिंग्स",
    logout: "लॉगआउट",
  },
  gu: {
    // Language Selection
    selectLanguage: "તમારી ભાષા પસંદ કરો",
    chooseLanguage: "ચાલુ રાખવા માટે તમારી પસંદીદા ભાષા પસંદ કરો",
    continue: "ચાલુ રાખો",
    
    // Welcome & Home
    welcome: "AgriSaathi માં તમારું સ્વાગત છે",
    tagline: "તમારો AI-સંચાલિત પાક ભલામણ સાથી",
    subtitle: "તમારી જમીન અને પરિસ્થિતિઓને અનુકૂળ સ્માર્ટ ખેતી ભલામણો મેળવો",
    getStarted: "શરૂ કરો",
    login: "લોગિન",
    signUp: "સાઇન અપ",
    
    // Authentication
    email: "ઇમેઇલ",
    password: "પાસવર્ડ",
    name: "પૂરું નામ",
    phone: "ફોન નંબર",
    forgotPassword: "પાસવર્ડ ભૂલી ગયા?",
    noAccount: "ખાતું નથી?",
    hasAccount: "પહેલેથી ખાતું છે?",
    loginButton: "લોગિન",
    signUpButton: "સાઇન અપ",
    
    // Farmer Details Form
    farmDetails: "ખેતરની વિગતો",
    personalInfo: "વ્યક્તિગત માહિતી",
    locationInfo: "સ્થાનની માહિતી",
    soilInfo: "માટીની માહિતી",
    country: "દેશ",
    state: "રાજ્ય",
    city: "શહેર",
    pincode: "પિનકોડ",
    date: "તારીખ",
    soilType: "માટીનો પ્રકાર",
    soilImage: "માટીનો ફોટો અપલોડ કરો",
    farmSize: "ખેતરનું કદ (એકરમાં)",
    cropHistory: "પાછલા પાકનો ઇતિહાસ",
    next: "આગળ",
    previous: "પહેલાં",
    home: "ઘર",
    submit: "ભલામણો મેળવો",
    
    // Soil Types
    alluvial: "કાંપવાળી માટી",
    black: "કાળી માટી",
    red: "લાલ માટી",
    laterite: "લેટેરાઇટ માટી",
    desert: "રણની માટી",
    mountain: "પર્વતીય માટી",
    
    // Recommendations
    recommendations: "પાક ભલામણો",
    recommendedCrops: "તમારા ખેતર માટે સૂચવેલ પાકો",
    backToForm: "વિગતો અપડેટ કરો",
    
    // Navigation
    dashboard: "ડેશબોર્ડ",
    profile: "પ્રોફાઇલ",
    settings: "સેટિંગ્સ",
    logout: "લોગઆઉટ",
  },
};

export type SupportedLanguage = 'en' | 'hi' | 'mr' | 'gu';

export const useTranslation = () => {
  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    const saved = localStorage.getItem('agrisaathi-language');
    return (saved as SupportedLanguage) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('agrisaathi-language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const changeLanguage = (newLanguage: SupportedLanguage) => {
    setLanguage(newLanguage);
  };

  return {
    t,
    language,
    changeLanguage,
    supportedLanguages: Object.keys(translations) as SupportedLanguage[],
  };
};