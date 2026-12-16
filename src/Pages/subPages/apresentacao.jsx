import React from 'react'
import Pictures from '../../assets/Components/Pictures.jsx'
import BoxText from '../../assets/Components/BoxText.jsx'
import Title from '../../assets/Components/Title.jsx'
import { assetUrl } from '../../utils/paths.js'

const Apresentacao = () => (
    <section id="home">
        <div className='flex flex-col items-center justify-center gap-2'>
            <Title
                text="Bem-vindo ao Portfólio de"
                size="text-[18px] sm:text-[20px] lg:text-[24px] xl:text-[32px]"
                color="text-light-blue"
                font="font-text"
                fontWeight="font-light"
            />
            <Title
                text="Estevam Jannuzzi"
                size="text-[32px] sm:text-[38px] lg:text-[42px] xl:text-[56px]"
                color="text-white"
            />
            <Title
                text="Dev Front-end | Designer | 3D Generalista"
                size="text-[12px] sm:text-[14px] xl:text-[18px]"
                color="text-light-gray"
                font="font-text"
                fontWeight="font-light"
            />
        </div>

        <div className="relative mx-auto mt-20 mb-8 flex w-full flex-col items-center justify-center gap-6 px-4 lg:ml-26 lg:px-0 lg:flex-row lg:gap-10 xl:ml-14">
            <BoxText
                text={
                    <>
                        <p>Olá! Sou Estevam Jannuzzi, desenvolvedor web com foco em React.js e JavaScript, apaixonado por criar interfaces, experiências interativas e soluções digitais.</p><br />
                        <p>Minha trajetória profissional começou no design gráfico e na computação gráfica, com experiência em modelagem 3D, texturização, animação, composição e criação de experiências visuais. Hoje, utilizo essa bagagem junto à programação para desenvolver aplicações web que combinam código, usabilidade e qualidade visual.</p>
                    </>
                }
                width="w-full lg:w-96 lg:max-w-96 xl:w-[420px] xl:max-w-[420px]"
                distance="z-20 relative"
                margin="m-0 md:mb-0 lg:mb-0 lg:mr-0"
                size="text-[12px] sm:text-[18px]"
            />
            <div className='relative z-10 w-full max-w-[320px] lg:w-[400px] lg:max-w-none xl:w-[420px]'>
                <img
                    src={assetUrl('pics/Esboco_DingBo.webp')}
                    alt=""
                    aria-hidden="true"
                    className='pointer-events-none absolute -bottom-6 left-[68%] z-[-1] w-[92%] -translate-x-1/2 -rotate-2 opacity-45'
                />
                <Pictures
                    src={assetUrl('pics/dingbo.webp')}
                    alt="DingBo"
                    width='w-full'
                    margin='m-0'
                    distance='relative z-10'
                    special='block'
                    effect
                />
            </div>
        </div>

        <div className='mx-auto mt-28 mb-12 flex w-full flex-col items-center justify-center gap-6 px-4 lg:mt-22 lg:px-0 lg:flex-row lg:gap-10'>
            <div className='relative z-10 w-full max-w-[320px] lg:w-[400px] lg:max-w-none xl:w-[380px]'>
                <img
                    src={assetUrl('pics/Esboco_Planta_Carnívora.webp')}
                    alt=""
                    aria-hidden="true"
                    className='pointer-events-none absolute bottom-6 left-[20%] z-[-1] w-[92%] -translate-x-1/2 -rotate-20 opacity-45'
                />
                <Pictures
                    src={assetUrl('pics/carnivor.webp')}
                    alt="Carnivor"
                    width='w-full'
                    margin='m-0'
                    distance='relative z-10'
                    special='block'
                    effect
                />
            </div>
            <BoxText
                text={
                    <>
                        <h3 className="mb-2 text-yellow"><strong>O que faço</strong></h3>
                        <ul className="list-disc space-y-1 pl-5">
                            <li>Desenvolvimento de aplicações web com React.js</li>
                            <li>Desenvolvimento de interfaces responsivas e interativas</li>
                            <li>JavaScript e integração com APIs</li>
                            <li>Desenvolvimento com Python</li>
                            <li>Criação de experiências visuais e interativas para a web</li>
                            <li>Integração entre desenvolvimento web e computação gráfica</li>
                            <li>Modelagem, animação e elementos 3D para experiências digitais</li>
                        </ul>
                    </>
                }
                width="w-full lg:w-96 lg:max-w-96 xl:w-[420px] xl:max-w-[420px]"
                distance="z-20 relative"
                position='right'
                margin="m-0 lg:mt-0 lg:ml-0"
                size="text-[12px] sm:text-[18px]"
            />
        </div>

        <div className="relative mx-auto mt-8 mb-8 flex w-full flex-col items-center justify-center gap-6 px-4 sm:mt-16 lg:ml-26 lg:px-0 lg:flex-row lg:gap-10 xl:ml-18">
            <BoxText
                text={
                    <>
                        <h3 className="mb-2 text-yellow"><strong>Meu diferencial</strong></h3>
                        <p>Acredito que uma boa aplicação não precisa escolher entre tecnologia e criatividade.</p><br />
                        <p>Minha experiência em computação gráfica me permite olhar para uma interface não apenas como código, mas também como uma experiência visual. Isso me ajuda a pensar em composição, animação, interação, iluminação, profundidade e narrativa visual — conhecimentos que hoje levo para o desenvolvimento web.</p><br />
                        <p className="text-yellow">Código + Design + 3D</p><br />
                        <p>É nessa interseção que quero continuar evoluindo como desenvolvedor.</p>
                    </>
                }
                width="w-full lg:w-96 lg:max-w-96 xl:w-[420px] xl:max-w-[420px]"
                distance="z-20 relative"
                margin="m-0 md:mb-0 lg:mb-0 lg:mr-0"
                size="text-[12px] sm:text-[18px]"
            />
            <div className='relative z-10 w-full max-w-[320px] lg:w-[460px] lg:max-w-none xl:w-[440px]'>
                <img
                    src={assetUrl('pics/Esboco_Gremlin.webp')}
                    alt=""
                    aria-hidden="true"
                    className='pointer-events-none absolute -bottom-6 left-[68%] z-[-1] w-[92%] -translate-x-1/2 rotate-8 opacity-45'
                />
                <Pictures
                    src={assetUrl('pics/gremlin.webp')}
                    alt="Gremlin"
                    width='w-full'
                    margin='m-0 lg:ml-0 lg:mt-0'
                    distance='relative z-10'
                    special='block'
                    effect
                />
            </div>
        </div>

        <div className='mx-auto mt-30 mb-4 flex w-full flex-col items-center justify-center gap-6 px-4 sm:mt-8 lg:px-0 lg:flex-row lg:gap-10'>
            <div className='relative z-10 w-full max-w-[320px] lg:w-[420px] lg:max-w-none xl:w-[300px]'>
                <img
                    src={assetUrl('pics/Esboco_Joystick.webp')}
                    alt=""
                    aria-hidden="true"
                    className='pointer-events-none absolute bottom-6 left-[8%] z-[-1] w-[100%] -translate-x-1/2 -rotate-20 opacity-45'
                />
                <Pictures
                    src={assetUrl('pics/joystick.webp')}
                    alt="Joystick"
                    width='w-full'
                    margin='m-0 lg:ml-0'
                    distance='relative z-10'
                    special='block'
                    effect
                />
            </div>
            <BoxText
                text={
                    <>
                        <h3 className="mb-2 text-yellow"><strong>Atualmente</strong></h3>
                        <p>Estou direcionando minha carreira para desenvolvimento web, com foco em oportunidades como Desenvolvedor Front-end / React.js, enquanto continuo explorando a aplicação da computação gráfica e do 3D na web.</p><br />
                        <p>Estou aberto a oportunidades profissionais, projetos e colaborações.</p><br />
                        <p className="text-center text-yellow font-family"><strong>VAMOS CRIAR ALGO?</strong></p>
                    </>
                }
                width="w-full lg:w-96 lg:max-w-96 xl:w-[420px] xl:max-w-[420px]"
                distance="z-20 relative"
                position='right'
                margin="m-0 lg:mt-0 lg:ml-0"
                size="text-[12px] sm:text-[18px]"
            />
        </div>
    </section>
)

export default Apresentacao
