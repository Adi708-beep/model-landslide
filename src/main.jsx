import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import Menu from './Menu.jsx';
import Make from './Make.jsx';
import Launch from './Launch.jsx';
import Coffee from './Coffee.jsx';
import Footer from './Footer.jsx';

// Keep the landing page and menu in one scrollable flow at "/" while
// preserving the standalone menu route.
const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
const Page = pathname === '/menu' ? (
  <Menu />
) : (
  <>
    <App />
    <Menu />
    <Make />
    <Launch />
    <Coffee />
    <Footer />
  </>
);

createRoot(document.getElementById('root')).render(Page);
