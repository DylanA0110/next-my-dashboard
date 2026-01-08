'use client';
import { IoCartOutline } from 'react-icons/io5';
import { SimpleWidget } from './SimpleWidget';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

const WidgetGrid = () => {
  const count = useSelector((state: RootState) => state.counter.count);
  return (
    <div className="flex flex-wrap items-center justify-center p-2 mt-2">
      <SimpleWidget
        title={String(count)}
        subtitle="Contador Redux"
        label="Contador"
        icon={<IoCartOutline size={50} />}
        href="/dashboard/counter"
      />
    </div>
  );
};

export default WidgetGrid;
