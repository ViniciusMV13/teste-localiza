import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import Card from "../components/Card";

interface CarouselEditedProps {
  items?: {
    id: number;
    title: string;
    price: string;
    rating: number;
    image: string;
  }[];
  loading?: boolean;
  error?: string;
  loadingMessage?: string;
  errorMessage?: string;
}

export default function CarouselEdited({
  items,
  loading = false,
  error = "",
  loadingMessage = "Carregando produtos...",
  errorMessage
}: CarouselEditedProps) {

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <p className="text-lg text-gray-600">{loadingMessage}</p>
      </div>
    );
  }

  if (error) {
    const displayErrorMessage = errorMessage || `Erro ao carregar produtos: ${error}`;
    return (
      <div className="flex justify-center items-center py-8">
        <p className="text-lg text-red-500">{displayErrorMessage}</p>
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="flex justify-center items-center py-8">
        <p className="text-lg text-gray-600">Nenhum produto encontrado</p>
      </div>
    );
  }

  return (
    <div className="flex max-w-[1360px] min-w-[550px]  bg-gray-300 justify-between px-6 py-6 rounded-lg">
      <Carousel
        className="w-full"
        opts={{
          align: "start",
          slidesToScroll: 1,
        }}
      >
        <CarouselContent className="overflow-visible">
          {items.map((item, index) => (
            <CarouselItem className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6 min-w-0" key={item.id || index}>
              <div className="p-1">
                <Card
                  id={item.id}
                  title={item.title}
                  price={item.price}
                  rating={item.rating}
                  image={item.image}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-0.5 h-11 w-11" />
        <CarouselNext className="mr-0.5 h-11 w-11" />
      </Carousel>
    </div>
  );
}
