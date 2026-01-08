import Image from 'next/image';
import {
  IoBrowsers,
  IoCalculator,
  IoHeart,
  IoLogoReact,
} from 'react-icons/io5';
import { CgPokemon } from 'react-icons/cg';
import SideBarMenuItem from './SideBarMenuItem';

const menuItems = [
  {
    path: '/dashboard/main',
    icon: <IoBrowsers size={32} />,
    title: 'Dashboard',
    subtitle: 'Dashboard Overview',
  },
  {
    path: '/dashboard/counter',
    icon: <IoCalculator size={32} />,
    title: 'Counter',
    subtitle: 'Contador Client Side',
  },
  {
    path: '/dashboard/pokemons',
    icon: <CgPokemon size={32} />,
    title: 'Pokemons',
    subtitle: 'Generacion Estatica',
  },
  {
    path: '/dashboard/favorites',
    icon: <IoHeart size={32} />,
    title: 'Favoritos',
    subtitle: 'Global State',
  },
];
export const SideBar = () => {
  return (
    <>
      <div
        id="menu"
        style={{ width: '400px' }}
        className="bg-gray-950 min-h-screen z-10 text-slate-300 w-64 left-0  overflow-y-scroll"
      >
        <div id="logo" className="my-4 px-6">
          <h1 className="flex items-center text-lg md:text-2xl font-bold text-white">
            <IoLogoReact className="mr-2" />
            Dashboard<span className="text-blue-500">Dylan</span>.
          </h1>
          <p className="text-slate-500 text-sm">
            Creando mi primer dashboard con Next.js 16 y Tailwind CSS
          </p>
        </div>
        <div id="profile" className="px-6 py-10">
          <p className="text-slate-500">Bienvenido,</p>
          <a href="#" className="inline-flex space-x-2 items-center">
            <span>
              <Image
                className="rounded-full w-8 h-8"
                src="/perfil.jpg"
                alt="Profile picture of Dylan Araica"
                width={50}
                height={50}
              />
            </span>
            <span className="text-sm md:text-base font-bold">Dylan Araica</span>
          </a>
        </div>
        <div id="nav" className="w-full px-6">
          {menuItems.map((item) => (
            <SideBarMenuItem key={item.path} {...item} />
          ))}
        </div>
      </div>
    </>
  );
};
