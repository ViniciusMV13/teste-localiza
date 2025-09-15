import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number | string): string {
  const numPrice = typeof price === 'string' ? Number(price) : price;
  return numPrice.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function calculateInstallment(price: number | string, installments: number = 10): string {
  const numPrice = typeof price === 'string' ? Number(price) : price;
  const installmentValue = Math.floor((numPrice / installments) * 100) / 100;
  return installmentValue.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}


