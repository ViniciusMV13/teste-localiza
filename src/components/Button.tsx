export default function ButtonCustom({ text, onClick, variant }: { variant?: 'destructive' | 'neutral'; text: string; onClick?: () => void }) {
  const getButtonStyles = () => {
    switch (variant) {
      case 'destructive':
        return 'bg-destructive text-white hover:bg-destructive/90';
      case 'neutral':
        return 'bg-primary-300/50 text-primary-900 hover:bg-primary-300';
      default:
        return 'bg-success text-white hover:bg-success/85';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`${getButtonStyles()} w-full font-semibold py-3 px-3 h-12 rounded-lg flex justify-center items-center transition-colors`}
    >
      <p>{text}</p>
    </button>
  );
}



