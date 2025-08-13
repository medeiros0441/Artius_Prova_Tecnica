import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4 flex items-center justify-between shadow-md">
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="h-10 mr-3" />
        <span className="font-bold text-xl text-blue-100">Artius - Prova Técnica</span>
      </div>
      <nav>
        <Link
          className="mr-4 text-white hover:text-green-200 transition-colors"
          to="/"
        >
          Produtos
        </Link>
        <Link
          className="text-white hover:text-green-200 transition-colors"
          to="/Sobre"
        >
          Sobre
        </Link>
      </nav>
    </header>
  );
}
