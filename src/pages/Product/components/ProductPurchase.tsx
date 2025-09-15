import ButtonCustom from '@/components/Button';
import InputCustom from '@/components/Input';
import { useCart } from '@/hooks/useCart';
import { useNavigate } from 'react-router-dom';
import type { Product } from '@/services/productsService';

interface ProductPurchaseProps {
  formattedPrice: string;
  formattedInstallment: string;
  product: Product;
}

export default function ProductPurchase({
  formattedPrice,
  formattedInstallment,
  product,
}: ProductPurchaseProps) {
  const { addItem } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addItem(product);
  };

  const handleBuyNow = () => {
    addItem(product);
    navigate('/cart');
  };

  return (
    <div className='flex sm:flex-row lg:flex-col flex-col gap-5 lg:h-[500px]  xl:min-w-[300px] lg:min-w-[240px] '>
      <div className='bg-white flex flex-col rounded-[20px] min-w-[240px] h-full w-full p-5'>
        <div className='flex-1 flex flex-col justify-between'>
          <div className='flex flex-col gap-4'>
            <p className='text-success'>Chegará gratis amanhã</p>
            <p className='text-sm'>Estoque disponível</p>
          </div>

          <div className='flex flex-col gap-5'>
            <div className='flex flex-col py-5 gap-2.5'>
              <p className='text-2xl font-bold'>R$ {formattedPrice}</p>
              <p className='text-sm text-success'>
                {`10x de R$ ${formattedInstallment} sem juros`}
              </p>
            </div>
            <div className='flex flex-col gap-2.5'>
              <ButtonCustom text='Comprar agora' onClick={handleBuyNow} />
              <ButtonCustom
                text='Adicionar ao carrinho'
                variant='neutral'
                onClick={handleAddToCart}
              />
            </div>
          </div>
        </div>
      </div>

      <div className='bg-white flex flex-col rounded-[10px] gap-2 px-2.5 py-5'>
        <p className='text-success'>Consulte o tempo de entrega</p>
        <div className='h-10'>
          <InputCustom search label='Insira seu CEP ' />
        </div>
      </div>
    </div>
  );
}


