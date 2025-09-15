import StarRating from "@/components/StarRating";

interface ProductInfoProps {
  product: {
    title: string;
    description: string;
    price: number;
    rating: number;
  };
  formattedPrice: string;
  formattedInstallment: string;
}

export default function ProductInfo({
  product,
  formattedPrice,
  formattedInstallment,
}: ProductInfoProps) {
  return (
    <div className='flex flex-col gap-8 min-w-[210px]'>
      <div className='flex flex-col gap-2.5'>
        <p className='text-2xl font-bold'>{product.title}</p>
        <StarRating rating={product.rating} />
        <p className='text-[40px] font-bold'>R$ {formattedPrice}</p>
        <p className='text-2xl font-medium text-success'>
          {`10x de R$ ${formattedInstallment} sem juros`}
        </p>
      </div>
      <p className='text-sm text-gray-600'>{product.description}</p>
    </div>
  );
}


