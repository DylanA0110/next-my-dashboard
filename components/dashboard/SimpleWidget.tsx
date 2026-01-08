import Link from 'next/link';
import { IoCafeOutline } from 'react-icons/io5';
interface Props {
  title: string;
  subtitle?: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
}
export const SimpleWidget = ({ title, subtitle, label, icon, href }: Props) => {
  return (
    <div className="bg-white shadow-xl p-3 sm:min-w-[25%] min-w-full  rounded-2xl border border-gray-50 mx-2 my-2">
      <div className="flex flex-col">
        <div>
          {label ? (
            <h2 className="font-bold text-gray-600 text-center">{label}</h2>
          ) : (
            <h2 className="font-bold text-gray-600 text-center">Label</h2>
          )}
        </div>
        <div className="my-3">
          <div className="flex flex-row items-center justify-center space-x-1 ">
            <div id="icon">{icon ? icon : <IoCafeOutline size={50} />}</div>
            <div id="temp" className="text-center">
              {title ? (
                <h4 className="text-4xl">{title}</h4>
              ) : (
                <h4 className="text-4xl">--</h4>
              )}
              {subtitle ? null : (
                <p className="text-xs text-gray-500">Subtitle</p>
              )}
            </div>
          </div>
        </div>

        <div className="w-full place-items-end text-right border-t-2 border-gray-100 mt-2">
          {href ? (
            <Link href={href} className="text-xs text-blue-500 hover:underline">
              Contador Click me
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
};
