import React from 'react'
import { PiLinkedinLogo } from "react-icons/pi";
import { FaInstagram } from "react-icons/fa";
import Pictures from './Pictures.jsx'
import { assetUrl } from '../../utils/paths.js'

const Footer = () => {
  return (
    <footer className='relative w-full font-text'>
      <div className="pointer-events-none absolute bottom-full left-0 z-10 flex w-full justify-center">
        <Pictures
          src={assetUrl('pics/Gremlin1080_Final.webp')}
          alt="Gremlin"
          width='w-[150px] sm:w-[210px] lg:w-[220px] xl:w-[390px]'
          margin='m-0'
          special='block fill-white drop-shadow-xl/50'
        />
      </div>
      <div className='flex h-[100px] w-full flex-col items-center justify-between bg-blue px-14 pt-2 pb-6 md:flex-row sm:pt-0 sm:pb-0'>
        <span className='text-center text-[10px] md:text-left sm:text-[14px]'>
          {new Date().getFullYear()} Feito por Estevam Jannuzzi&copy;. Todos os direitos reservados.
        </span>
        <div className='flex gap-4 mt-0 md:ml-auto'>
          <a href='https://www.linkedin.com/in/estevam-jannuzzi-217355bb/' target='_blank' rel='noopener noreferrer' className='cursor-pointer bg-transparent border-none p-0 hover:text-light-blue'>
            <PiLinkedinLogo size={24} />
          </a>
          <a href='https://www.instagram.com/estevam_jannuzzi/' target='_blank' rel='noopener noreferrer' className='cursor-pointer bg-transparent border-none p-0 hover:text-light-blue'>
            <FaInstagram size={24} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
