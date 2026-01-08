import { CartCounter } from '@/shoping-cart';
import { Metadata } from 'next';

const metadata: Metadata = {
  title: 'Counter Page',
  description: 'A simple counter page',
};
export interface CounterResponse {
  method: string;
  count: number;
}

export const getApiCounter = async (): Promise<CounterResponse> => {
  const data = await fetch('/api/counter');
  return data.json();
};
const CounterPage = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <span>Productos en el carrito</span>
      <CartCounter value={20} />
    </div>
  );
};

export default CounterPage;
