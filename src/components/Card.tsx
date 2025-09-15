import StarRating from "./StarRating";
import { useNavigate } from 'react-router-dom';

interface CardProps {
  id: number;
  title: string;
  price: string;
  rating: number;
  image: string;
}

// Função para formatar preço com vírgula decimal e ponto para milhares
const formatPrice = (price: string): string => {
  const numPrice = Number(price);
  return numPrice.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export default function Card(props: CardProps) {
  const navigate = useNavigate();
  const formattedPrice = formatPrice(props.price);

  // Cálculo das parcelas mantendo a precisão sem arredondamento
  const installmentValueNum = Math.floor((Number(props.price) / 10) * 100) / 100;
  const installmentValue = installmentValueNum.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleCardClick = () => {
    navigate(`/produto/${props.id}`);
  };

  return (
    <div
      className="h-80 w-50 min-w-50 bg-white rounded-xl shadow-card flex flex-col cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={handleCardClick}
    >
      <div className='h-37.5'><img className='rounded-xl rounded-b-none h-full w-full' src={props.image} alt="" />
      </div>
      <div className='flex-1 flex flex-col p-2.5 justify-between'>
        <p className="text-base overflow-hidden text-ellipsis"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            lineHeight: '1.2em',
            maxHeight: '2.4em'
          }}>
          {props.title}
        </p>
        <p className="text-xl font-bold">R$ {formattedPrice}</p>
        <StarRating rating={props.rating} />
        <p className="text-sm text-success">10x R$ {installmentValue} sem juros</p>
        <p className="text-sm font-semibold text-success">Frete grátis</p>
      </div>

    </div>
  );
}