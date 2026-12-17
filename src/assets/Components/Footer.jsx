import React from 'react'
import { Link } from 'react-router-dom'
import { PiLinkedinLogo } from "react-icons/pi";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import Pictures from './Pictures.jsx'
import { assetUrl } from '../../utils/paths.js'
import { sectionRoutes } from '../../utils/sectionRoutes.js'
import { scrollToElementSmooth, scrollToTopSmooth } from './SmoothScroll.jsx'

const Footer = () => {
  const links = [
    { name: "Home", to: "/" },
    { name: "Programação", to: "/programacao" },
    { name: "Web/Canais", to: "/webcanais" },
    { name: "Vídeos/Imagens", to: "/vidimagens" },
    { name: "Currículo", to: "/curriculo" },
    { name: "Contato", to: "/contato" },
  ]

  const handleNavigationClick = (to) => {
    if (to === "/") {
      scrollToTopSmooth()
      return
    }

    scrollToElementSmooth(document.getElementById(sectionRoutes[to]))
  }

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
      <div className='w-full bg-blue px-6 py-8 sm:px-10 lg:px-14'>
        <div className='mx-auto grid max-w-7xl grid-cols-1 gap-8 text-center md:grid-cols-3 md:items-start md:text-left'>
          <div className='flex flex-col items-center md:items-start'>
            <Link
              to="/"
              onClick={() => handleNavigationClick("/")}
              className="mb-3 cursor-pointer transition-transform hover:scale-110"
            >
              <Pictures
                src={assetUrl('pics/logo.webp')}
                alt="Logo"
                width="w-[36px] sm:w-[46px] lg:w-[72px]"
                special="pointer-events-none"
              />
            </Link>
            <span className='text-[12px] lg:text-[14px]'>
              {new Date().getFullYear()} Feito por Estevam Jannuzzi&copy;.<br /> Todos os direitos reservados.
            </span>
          </div>

          <div className='flex flex-col items-center md:items-start'>
            <h2 className='mb-3 text-lg font-black font-family text-light-blue'>Navegue</h2>
            <nav className='flex flex-col gap-y-2'>
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => handleNavigationClick(link.to)}
                  className='cursor-pointer text-sm transition-colors hover:text-light-blue'
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className='flex flex-col items-center md:items-end'>
            <div className='mt-4 flex gap-4'>
              <a
                href='https://wa.me/5511952029128?text=Olá! Como posso te ajudar?'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='WhatsApp'
                className='cursor-pointer bg-transparent border-none p-0 hover:text-light-blue'
              >
                <FaWhatsapp size={38} />
              </a>
              <a href='https://www.linkedin.com/in/estevam-jannuzzi-217355bb/' target='_blank' rel='noopener noreferrer' aria-label='LinkedIn' className='cursor-pointer bg-transparent border-none p-0 hover:text-light-blue'>
                <PiLinkedinLogo size={38} />
              </a>
              <a href='https://www.instagram.com/estevam_jannuzzi/' target='_blank' rel='noopener noreferrer' aria-label='Instagram' className='cursor-pointer bg-transparent border-none p-0 hover:text-light-blue'>
                <FaInstagram size={38} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
