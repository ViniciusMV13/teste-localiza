import { IconShoppingCart } from '@tabler/icons-react';
import { useCart } from '../hooks/useCart';
import { useNavigate } from 'react-router-dom';

export default function CartIcon() {
  const { state } = useCart();
  const navigate = useNavigate();

  const uniqueItemsCount = state.items.length;

  const handleCartClick = () => {
    navigate('/cart');
  };

  return (
    <div
      className='flex items-center bg-white rounded-full text-primary-900 h-10 w-10 justify-center cursor-pointer relative'
      onClick={handleCartClick}
    >
      <IconShoppingCart />
      {uniqueItemsCount > 0 && (
        <div className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold'>
          {uniqueItemsCount > 99 ? '99+' : uniqueItemsCount}
        </div>
      )}
    </div>
  );
}


