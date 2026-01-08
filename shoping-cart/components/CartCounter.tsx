'use client';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/store';
import {
  addOne,
  initCounterState,
  substractOne,
} from '@/store/counter/counterSlice';
import { useEffect } from 'react';
import { getApiCounter } from '@/app/dashboard/counter/page';

export const CartCounter = ({ value = 0 }) => {
  const dispatch = useDispatch();
  const counter = useSelector((state: RootState) => state.counter.count);

  const increment = () => dispatch(addOne());
  const decrement = () => dispatch(substractOne());

  useEffect(() => {
    getApiCounter().then((data) => {
      dispatch(initCounterState(data.count));
    });
  }, [dispatch]);
  return (
    <>
      <span className="text-9xl">{counter}</span>

      <div className="flex">
        <button
          onClick={increment}
          className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-25 mr-2"
        >
          +1
        </button>
        <button
          onClick={decrement}
          className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-25 mr-2"
        >
          -1
        </button>
      </div>
    </>
  );
};
