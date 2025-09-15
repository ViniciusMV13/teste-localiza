interface LoadingStateProps {
  isLoading: boolean;
  error?: Error | null;
  hasProduct: boolean;
}

export default function LoadingState({ isLoading, error, hasProduct }: LoadingStateProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg">Carregando produto...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg text-red-500">Erro ao carregar produto: {error.message}</p>
      </div>
    );
  }

  if (!hasProduct) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg">Produto não encontrado</p>
      </div>
    );
  }

  return null;
}


