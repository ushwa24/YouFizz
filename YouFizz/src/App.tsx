import { useState, useCallback } from 'react';
import SideMenu from './components/SideMenu';
import ContentArea from './components/ContentArea';
import SplashScreen from './components/SplashScreen';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeSection, setActiveSection] = useState('products');

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="app">
      <SideMenu activeSection={activeSection} onSectionChange={setActiveSection} />
      <ContentArea activeSection={activeSection} />
    </div>
  );
}

export default App;
