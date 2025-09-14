import logo from '../assets/localiza-logo.png';
import { IconUser, IconShoppingCart, IconChevronCompactDown, IconMenuDeep } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import Input from './Input';



export default function Header() {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className='w-full min-w-[600px] xl:min-w-[1280px]'>
      <div className="bg-primary-800 h-20 flex items-center justify-between px-6">

        <div className="cursor-pointer  hidden md:block" onClick={handleLogoClick}>
          <img src={logo} alt="Logo da localiza" />
        </div>

        <div className='h-10'>
          <Input label="Search" search />
        </div>

        <div className="gap-4 hidden sm:flex">
          <div className='flex items-center bg-white rounded-full text-primary-900 h-10 w-10 justify-center cursor-pointer'>
            <IconShoppingCart />
          </div>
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

        <div className="flex gap-1.5 cursor-pointer">
          <p >Categorias</p>
          <IconChevronCompactDown className='mt-0.5' />
        </div>

        <div className='cursor-pointer'>
          <p>Ver todos os produtos</p>
        </div>

        <div className='cursor-pointer'>
          <p>Produtos em destaque</p>
        </div>

      </div>
    </header>
  );
}