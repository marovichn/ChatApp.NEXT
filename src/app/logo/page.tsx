import { Icons } from '@/components/Icons'
import { FC } from 'react'

interface pageProps {
  
}

const page: FC<pageProps> = ({}) => {
  return (
    <div className='h-screen w-full flex items-center justify-center'>
      <h1 className='text-[90px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-400 md:text-[120px]'>
        S
      </h1>
      <Icons.Logo className='text-lime-400 mt-3' size={70}></Icons.Logo>
    </div>
  );
}

export default page