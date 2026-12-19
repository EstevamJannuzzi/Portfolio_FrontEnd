import React, { useState } from 'react'
import Pictures from '../../assets/Components/Pictures.jsx'
import Title from '../../assets/Components/Title.jsx'
import Button from '../../assets/Components/Button.jsx'
import Accordion from '../../assets/Components/Accordion.jsx'
import Charts from '../../assets/Components/Charts.jsx'
import curriculoSkills from '../../assets/Data/curriculoSkills.js'
import { assetUrl } from '../../utils/paths.js'

const Curriculo = () => {
    const [openAccordions, setOpenAccordions] = useState(() => new Set())

    const toggleAccordion = (index) => {
        setOpenAccordions((current) => {
            const next = new Set(current)
            if (next.has(index)) {
                next.delete(index)
            } else {
                next.add(index)
            }
            return next
        })
    }

    const handleDownloadPresentation = () => {
        const anchor = document.createElement('a')
        anchor.href = assetUrl('ppt/Apresentacao_Portfolio_Estevam_V5.ppsx')
        anchor.download = 'Apresentacao_Portfolio_Estevam_V5.ppsx'
        document.body.appendChild(anchor)
        anchor.click()
        document.body.removeChild(anchor)
    }

    return (
        <section id="curriculo" className="scroll-mt-24 py-12">
            <div className="flex flex-col items-center justify-center gap-2 text-center">
                <Title
                    text="Currículo"
                    size="text-[32px] sm:text-[34px] lg:text-[38px] xl:text-[44px]"
                />

                <div className="mt-4 mb-4 flex flex-col items-center justify-center gap-4">
                    <Pictures
                        src={assetUrl('pics/User.webp')}
                        alt="Estevam Jannuzzi"
                        width="w-20 sm:w-28 lg:w-26 xl:w-40"
                        special="rounded-full outline-2 outline-offset-6 outline-solid outline-light-blue pointer-events-none"
                    />

                    <Button
                        text="Baixar Apresentação"
                        onClick={handleDownloadPresentation}
                        width="w-[160px] xl:w-[200px]"
                    />
                </div>

                <div className="z-20 flex flex-col items-center justify-center gap-y-4">
                    <Accordion
                        title="Resumo Profissional:"
                        description={
                            <>
                                <p>Sou Designer Gráfico formado pela Universidade Paulista (UNIP) em 2011, com sólida experiência em design visual, modelagem 3D, animação e desenvolvimento de soluções digitais. Ao longo da minha trajetória profissional, construí uma visão multidisciplinar que une criatividade, tecnologia e atenção aos detalhes, e atualmente direciono essa experiência para a área de Desenvolvimento Front-end Web.</p>
                                <p>Iniciei minha carreira na empresa de engenharia Lubrin, atuando na criação de projetos tridimensionais de motores, redutores e componentes técnicos. Nesse período, também desenvolvi materiais gráficos, gerenciei o site institucional e trabalhei com edição de vídeos e imagens, adquirindo experiência prática na criação e manutenção de conteúdos para ambientes digitais.</p>
                                <p>Posteriormente, atuei como freelancer no estúdio de desenvolvimento de games IzotonicStudios, contribuindo com modelagem 3D, texturização e animações 2D e 3D para personagens e cenários. Essa experiência ampliou minha capacidade de trabalhar com projetos digitais, compreender diferentes etapas de produção e transformar conceitos visuais em experiências interativas.</p>
                                <p>Atualmente, atuo como Designer na MentalPlus®, empresa responsável pelo aplicativo homônimo voltado à área neuropsicológica. Sou responsável pela modelagem e animação do mascote Dr. Brainy, além da manutenção do site da empresa, experiência que fortaleceu meu interesse pelo desenvolvimento web e pela criação de interfaces digitais.</p>
                                <p>Minha formação e experiência em design me proporcionam uma forte base em composição visual, tipografia, cores, hierarquia de informação, usabilidade e experiência do usuário, competências que considero fundamentais para o desenvolvimento de interfaces web eficientes e visualmente consistentes.</p>
                                <p>Tenho grande interesse por tecnologia e inovação e busco constantemente aprimorar meus conhecimentos em desenvolvimento Front-end e novas ferramentas. Sou um profissional colaborativo, proativo, objetivo e determinado, com forte atenção aos detalhes e facilidade para unir visão criativa e pensamento técnico na resolução de problemas.</p>
                                <p>Busco uma oportunidade na área de Desenvolvimento Front-end, onde possa unir minha experiência consolidada em design à programação e ao desenvolvimento de interfaces web, contribuindo para a criação de produtos digitais funcionais, responsivos e com excelente experiência para o usuário.</p>
                            </>
                        }
                        isOpen={openAccordions.has(0)}
                        onToggle={() => toggleAccordion(0)}
                    />

                    <Accordion
                        title="Formação Acadêmica:"
                        description={
                            <>
                                <p><strong className="text-yellow">Graduado em Design Gráfico - </strong>Faculdade UNIP – <span className="text-xs sm:text-sm">Concluído 12/2011</span></p>
                                <p><strong className="text-yellow">Ensino Médio Técnico em Eletrônica –</strong> Colégio S.A.A. – <span className="text-xs sm:text-sm">Concluído 12/1997</span></p>
                            </>
                        }
                        isOpen={openAccordions.has(1)}
                        onToggle={() => toggleAccordion(1)}
                    />

                    <Accordion
                        title="Idiomas:"
                        description={
                            <>
                                <p><strong className="text-yellow">Inglês -</strong>  Intermediário</p>
                                <p><strong className="text-yellow">Espanhol -</strong> Básico</p>
                            </>
                        }
                        isOpen={openAccordions.has(2)}
                        onToggle={() => toggleAccordion(2)}
                    />

                    <Accordion
                        title="Experiência Profissional:"
                        description={
                            <>
                                <p><strong className="text-yellow">MENTALPLUS®</strong></p>
                                <p className="pl-4 text-gray">DESENVOLVEDOR FRONT-END (Freelancer) | <span className="text-xs sm:text-sm">01/2022 - Atual</span></p>
                                <p className="pl-4">Desenvolvimento e manutenção de aplicações web utilizando React.js, JavaScript e Python.</p>
                                <p className="pl-4 mb-4">Desenvolvimento de interfaces e funcionalidades para aplicações web.</p>
                                <p className="pl-4 mb-4">Integração e manutenção de componentes e funcionalidades existentes.</p>
                                <p className="pl-4 mb-4">Manutenção e evolução do site da empresa.</p>
                                <p className="pl-4 mb-4">Colaboração na criação de soluções digitais combinando desenvolvimento de software, design e conteúdo visual.</p>
                                <br />

                                <p><strong className="text-yellow">IZOTONIC STUDIOS</strong></p>
                                <p className="pl-4 text-gray">3D GENERALISTA (Freelancer) | <span className="text-xs sm:text-sm">01/2016 - Atual</span></p>
                                <p className="pl-4">Atuação como freelancer em projetos de desenvolvimento de games, produzindo conteúdo visual e assets 3D para jogos.</p>
                                <p className="pl-4 mb-4">Principais atividades:</p>
                                <ul className="mb-4 list-disc space-y-2 pl-10">
                                    <li>Modelagem 3D de personagens e objetos</li>
                                    <li>Modelagem de cenários e elementos para games</li>
                                    <li>Texturização</li>
                                    <li>Animação 3D</li>
                                    <li>Animação 2D</li>
                                    <li>Preparação e configuração de personagens</li>
                                    <li>Desenvolvimento de assets para projetos de games</li>
                                    <li>Criação e preparação de conteúdo visual para integração aos projetos</li>
                                </ul>
                                <br />

                                <p><strong className="text-yellow">LUBRIN</strong></p>
                                <p className="pl-4 text-gray">DESIGNER GRÁFICO | <span className="text-xs sm:text-sm">04/2011 - 12/2014</span></p>
                                <p className="pl-4">Atuação na criação de projetos visuais e conteúdos digitais para uma empresa da área de engenharia.</p>
                                <p className="pl-4">Principais atividades:</p>
                                <ul className="mb-4 list-disc space-y-2 pl-10">
                                    <li>Criação de projetos e modelos 3D de motores, redutores e componentes</li>
                                    <li>Modelagem e apresentação de projetos de engenharia</li>
                                    <li>Criação de materiais gráficos</li>
                                    <li>Desenvolvimento de flyers e folders</li>
                                    <li>Edição de imagens</li>
                                    <li>Edição e produção de vídeos</li>
                                    <li>Manutenção e atualização de conteúdo do site</li>
                                    <li>Desenvolvimento de materiais digitais para comunicação da empresa</li>
                                </ul>
                                <p className="pl-4">Essa experiência proporcionou contato com projetos técnicos e a aplicação de computação gráfica em ambientes de engenharia.</p>
                            </>
                        }
                        isOpen={openAccordions.has(3)}
                        onToggle={() => toggleAccordion(3)}
                    />

                    <Accordion
                        title="Participações:"
                        description={
                            <p><strong className="text-yellow">Experiência em eventos e competições do setor:</strong>
                            <ul className="mb-4 list-disc space-y-2 pl-10">
                                <li>Big Festival</li>
                                <li>Campus Party</li>
                                <li>Game Jam <span className="text-xs sm:text-sm">(campeão em 2019)</span></li>
                                <li>Mentor no Game Jam+</li>
                            </ul>
                            </p>
                        }
                        isOpen={openAccordions.has(4)}
                        onToggle={() => toggleAccordion(4)}
                    />
                </div>
            </div>

            <div className="mt-4 flex min-h-40 justify-center px-4">
                <Charts
                    title="Minhas Skills"
                    size={96}
                    data={curriculoSkills}
                />
            </div>
        </section>
    )
}

export default Curriculo
