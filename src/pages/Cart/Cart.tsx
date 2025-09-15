import { useState } from 'react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../lib/utils';
import ButtonCustom from '../../components/Button';
import { IconTrash, IconPlus, IconMinus } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { state, updateQuantity, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const [purchaseCompleted, setPurchaseCompleted] = useState(false);

  const handleQuantityInputChange = (productId: number, value: string) => {
    const newQuantity = parseInt(value) || 1;
    if (newQuantity > 0) {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  const handleFinalizePurchase = () => {
    clearCart();
    setPurchaseCompleted(true);
  };

  if (purchaseCompleted) {
    return (
      <div className="flex flex-col max-w-[1420px] px-4 lg:px-12.5 py-12.5 mx-auto">
        <div className="bg-gray-300 rounded-[20px] p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold mb-4 text-green-600">Compra finalizada com sucesso!</h1>
            <p className="text-gray-600 mb-6">Obrigado pela sua compra. Seu pedido foi processado e você receberá uma confirmação em breve.</p>
          </div>
          <div className='max-w-[400px] mx-auto'>
            <ButtonCustom text="Continuar comprando" onClick={handleContinueShopping} />
          </div>
        </div>
      </div>
    );
  }

  if (state.items.length === 0) {
    return (
      <div className="flex flex-col max-w-[1420px] px-4 lg:px-12.5 py-12.5 mx-auto">
        <div className="bg-gray-300 rounded-[20px] p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Seu carrinho está vazio</h1>
          <p className="text-gray-600 mb-6">Adicione produtos ao seu carrinho para continuar comprando.</p>
          <div className='max-w-[400px] mx-auto'>
            <ButtonCustom text="Continuar comprando" onClick={handleContinueShopping} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col max-w-[1420px] min-w-[580px] px-4 lg:px-12.5 py-12.5 mx-auto gap-6">
      <h1 className="text-3xl font-bold">Finalizar pedido</h1>

      <div className="bg-gray-300 flex flex-col lg:flex-row rounded-[20px] justify-between px-4 py-4 sm:px-6 sm:py-6 xl:py-12.5 xl:px-12.5 gap-6 lg:gap-10">
        <div className="flex flex-col bg-white min-h-[500px] lg:max-w-[740px] xl:max-w-full rounded-[20px] w-full p-4 sm:p-5 gap-5 justify-between">
          <div className="space-y-4">
            {state.items.map((item) => (
              <div key={item.product.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                <div className="hidden md:flex items-center gap-4">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  />

                  <div className="flex flex-col w-full min-w-0">
                    <p className="text-lg text-gray-900  pr-2">{item.product.title}</p>
                    <p className="text-sm text-gray-600">R$ {formatPrice(item.product.price)} cada</p>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remover item"
                    >
                      <IconTrash size={18} />
                    </button>

                    <div className="flex items-center gap-1 px-2 py-1 border border-gray-300 rounded-full bg-gray-50">
                      <button
                        onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                        className="h-6 w-6 flex justify-center items-center text-white bg-primary-500 rounded-full hover:bg-primary-600 transition-colors"
                      >
                        <IconMinus size={14} />
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleQuantityInputChange(item.product.id, e.target.value)}
                        className="w-10 text-center bg-transparent border-none outline-none text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                        className="h-6 w-6 flex justify-center items-center text-white bg-primary-500 rounded-full hover:bg-primary-600 transition-colors"
                      >
                        <IconPlus size={14} />
                      </button>
                    </div>

                    <div className="text-right min-w-[100px]">
                      <p className="text-lg font-semibold text-gray-900">
                        R$ {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="md:hidden">
                  <div className="flex gap-3 mb-3">
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-base text-gray-900 leading-tight mb-1">{item.product.title}</p>
                      <p className="text-sm text-gray-600">R$ {formatPrice(item.product.price)} cada</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remover item"
                      >
                        <IconTrash size={18} />
                      </button>

                      <div className="flex items-center gap-1 px-2 py-1 border border-gray-300 rounded-full bg-gray-50">
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                          className="h-6 w-6 flex justify-center items-center text-white bg-primary-500 rounded-full hover:bg-primary-600 transition-colors"
                        >
                          <IconMinus size={14} />
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleQuantityInputChange(item.product.id, e.target.value)}
                          className="w-10 text-center bg-transparent border-none outline-none text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                          className="h-6 w-6 flex justify-center items-center text-white bg-primary-500 rounded-full hover:bg-primary-600 transition-colors"
                        >
                          <IconPlus size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900">
                        R$ {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-200 flex justify-between items-center  p-4 mt-2">
            <span className="text-lg font-semibold text-gray-800">Total do Carrinho:</span>
            <p className="text-2xl font-bold text-primary-500">R$ {formatPrice(state.totalPrice)}</p>
          </div>
        </div>


        <div className="flex flex-col gap-5 lg:h-[500px] lg:min-w-[280px] xl:min-w-[320px]">
          <div className="bg-white rounded-[20px] p-4 sm:p-6 sticky top-4">
            <h2 className="text-xl font-bold mb-4">Resumo do Pedido</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Subtotal ({state.totalItems} {state.totalItems === 1 ? 'item' : 'itens'}):</span>
                <span className="font-medium">R$ {formatPrice(state.totalPrice)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Frete:</span>
                <span className="text-success font-medium">Grátis</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-primary-500">R$ {formatPrice(state.totalPrice)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <ButtonCustom text="Finalizar Compra" onClick={handleFinalizePurchase} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



