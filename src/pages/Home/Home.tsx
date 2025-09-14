import CarouselEdited from "@/components/Carousel";
import { useHome } from "./useHome";

export default function Home() {
  const { firstCarouselItems, secondCarouselItems, loading, error } = useHome();

  return (
    <div className="flex flex-col max-w-[1420px] min-w-[600px] px-7.5 mx-auto">
      <div className="py-8 text-primary-900">
        <h1 className="text-4xl font-semibold">Ofertas do dia</h1>
      </div>

      <div className="flex flex-col gap-10">
        <CarouselEdited
          items={firstCarouselItems}
          loading={loading}
          error={error || undefined}
        />
        <CarouselEdited
          items={secondCarouselItems}
          loading={loading}
          error={error || undefined}
        />
      </div>
    </div>
  );
}