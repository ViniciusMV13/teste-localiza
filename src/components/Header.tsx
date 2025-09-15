import logo from '@/assets/localiza-logo.png';
import { IconUser, IconMenuDeep } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Input from './Input';
import CartIcon from './CartIcon';

export default function Header() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/all-products?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/all-products');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleAllProductsClick = () => {
    navigate('/all-products');
  };

  return (
    <header className='w-full'>
      <div className="bg-primary-800 h-20 flex items-center justify-between px-4 sm:px-6">

        <div className="cursor-pointer  hidden md:block" onClick={handleLogoClick}>
          <img src={logo} alt="Logo da localiza" />
        </div>

        <div className='h-10 flex-1 max-w-md mx-4 sm:mx-8'>
          <Input
            label="Pesquisar produtos..."
            search
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            onSearchClick={handleSearch}
          />
        </div>

        <div className="gap-4 hidden sm:flex">
          <CartIcon />
          <div className='flex items-center bg-white rounded-full text-primary-900 h-10 w-10 justify-center cursor-pointer'>
            <IconUser />
          </div>
        </div>

        <div className='sm:hidden text-white cursor-pointer flex
         items-center justify-center'>
          <IconMenuDeep size={40} />
        </div>


      </div>


      <div className="bg-primary-900 h-10 hidden sm:flex items-center px-11 gap-5 text-white">
        <div className='cursor-pointer hover:text-gray-200 transition-colors' onClick={handleAllProductsClick}>
          <p>Ver todos os produtos</p>
        </div>

      </div>
    </header>
  );
}


