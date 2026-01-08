import { WidgetGrid } from '@/components';
import { Metadata } from 'next';

const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Dashboard main page',
};
const Mainpage = () => {
  return (
    <main className="text-black">
      <h1 className="text-center mt-2 text-3xl">Dashboard</h1>

      <section className="mt-4">
        <h2 className="text-center text-xl p-4">Información General</h2>
        <WidgetGrid />
      </section>
    </main>
  );
};

export default Mainpage;
