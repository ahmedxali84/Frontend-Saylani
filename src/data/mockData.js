export const mockReports = [
  {
    id: 1,
    title: 'Blood Test Report',
    date: '2024-01-15',
    type: 'Blood Test',
    summary: 'Normal blood sugar levels detected. Slightly elevated cholesterol.',
    abnormalValues: ['Cholesterol: 220 mg/dL'],
    doctorQuestions: ['Should cholesterol medication be considered?'],
    foodSuggestions: ['Increase fiber intake', 'Reduce saturated fats'],
    homeRemedies: ['30 min daily walk', 'Green tea consumption']
  },
  {
    id: 2,
    title: 'Diabetes Checkup',
    date: '2024-01-10',
    type: 'Sugar Test',
    summary: 'Well controlled blood sugar levels.',
    abnormalValues: [],
    doctorQuestions: ['Continue current medication dosage?'],
    foodSuggestions: ['Maintain balanced diet', 'Avoid sugary drinks'],
    homeRemedies: ['Regular exercise', 'Adequate sleep']
  }
];

export const mockVitals = [
  { id: 1, date: '2024-01-15', bp: '120/80', sugar: '98', weight: '70kg' },
  { id: 2, date: '2024-01-14', bp: '118/78', sugar: '102', weight: '70.5kg' },
  { id: 3, date: '2024-01-13', bp: '122/82', sugar: '95', weight: '70.2kg' },
];

export const curatedThemes = {
  'Ocean Breeze': {
    colors: {
      primary: '#06b6d4',
      secondary: '#3b82f6',
      accent: '#8b5cf6',
      background: '#f0f9ff',
      surface: '#ffffff',
      textPrimary: '#0c4a6e',
      textSecondary: '#0369a1',
    },
    typography: { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'normal' },
    layout: { density: 'comfortable', borderRadius: 20, shadow: 'regular' },
    animations: { enabled: true, speed: 0.3 },
    accent: { gradientEnabled: true, gradientStart: '#06b6d4', gradientEnd: '#3b82f6', gradientAngle: 135 }
  },
  'Sunset Glow': {
    colors: {
      primary: '#f59e0b',
      secondary: '#ef4444',
      accent: '#ec4899',
      background: '#fffbeb',
      surface: '#ffffff',
      textPrimary: '#451a03',
      textSecondary: '#92400e',
    },
    typography: { fontFamily: 'Nunito, system-ui, sans-serif', fontSize: 'normal' },
    layout: { density: 'comfortable', borderRadius: 24, shadow: 'regular' },
    animations: { enabled: true, speed: 0.4 },
    accent: { gradientEnabled: true, gradientStart: '#f59e0b', gradientEnd: '#ef4444', gradientAngle: 45 }
  }
};