import ProductsPage from './ProductsPage';
import CartPage from './CartPage';
import './ContentArea.css';

interface ContentAreaProps {
  activeSection: string;
}

const ContentArea = ({ activeSection }: ContentAreaProps) => {
  const renderContent = () => {
    switch (activeSection) {
      case 'products':
        return <ProductsPage />;
      case 'company-history':
        return (
          <div className="content-section">
            <h1>Company History</h1>
            <p>Learn about our company's journey in the carbonated beverage industry.</p>
          </div>
        );
      case 'about-products':
        return (
          <div className="content-section">
            <h1>About our Products</h1>
            <p>Discover what makes our carbonated beverages special and unique.</p>
          </div>
        );
      case 'cart':
        return <CartPage />;
      case 'about':
        return (
          <div className="content-section">
            <h1>About the App</h1>
            <p>
              This app is designed to help you explore and manage information about carbonated beverages.
              Browse our wide selection of drinks, and discover your favorites with our intuitive interface.
            </p>
          </div>
        );
      case 'developers':
        return (
          <div className="content-section">
            <h1>Developers</h1>
            <div className="developer-list">
              <div className="developer-card">
                <h3>C-JAY AMANCIO</h3>
              </div>
              <div className="developer-card">
                <h3>JOSHUA DANIEL A. VARDELEON</h3>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="content-section">
            <h1>Contact Us</h1>
            <p>Get in touch with us for any inquiries or feedback.</p>
          </div>
        );
      default:
        return (
          <div className="content-section">
            <h1>Welcome</h1>
            <p>Select a section from the menu.</p>
          </div>
        );
    }
  };

  return <main className="content-area">{renderContent()}</main>;
};

export default ContentArea;
