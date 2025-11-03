import { useState } from 'react';
import './SideMenu.css';

interface SideMenuProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const SideMenu = ({ activeSection, onSectionChange }: SideMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'products', label: 'Products', icon: '🥤' },
    { id: 'company-history', label: 'Company History', icon: '📚' },
    { id: 'about-products', label: 'About our Products', icon: '🍹' },
    { id: 'cart', label: 'Cart', icon: '🛒' },
    { id: 'about', label: 'About the App', icon: 'ℹ' },
    { id: 'developers', label: 'Developers', icon: '👨‍💻' },
    { id: 'contact', label: 'Contact Us', icon: '📧' },
  ];

  const handleItemClick = (id: string) => {
    onSectionChange(id);
    setIsOpen(false);
  };

  return (
    <>
      <button
        className="hamburger-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`side-menu-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} />

      <nav className={`side-menu ${isOpen ? 'open' : ''}`}>
        <div className="side-menu-user-section">
          <div className="user-avatar">👤</div>
          <div className="user-info">
            <h3>User Name</h3>
            <p>+1 (555) 000-0000</p>
          </div>
        </div>

        <ul className="side-menu-list">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleItemClick(item.id)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default SideMenu;
