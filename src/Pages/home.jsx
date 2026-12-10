import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import DefaultScreen from '../assets/Components/DefaultScreen.jsx'

import Apresentacao from './subPages/apresentacao.jsx'
import Programacao from './subPages/programacao.jsx'
import VidImagens from './subPages/vidimagens.jsx'
import WebCanais from './subPages/webcanais.jsx'
import Curriculo from './subPages/curriculo.jsx'
import Contatos from './subPages/contatos.jsx'
import { assetUrl } from '../utils/paths.js'
import { sectionRoutes } from '../utils/sectionRoutes.js'
import { scrollToElementSmooth, scrollToTopSmooth } from '../assets/Components/SmoothScroll.jsx'

const Home = () => {
    const location = useLocation()

    useEffect(() => {
        const targetId = sectionRoutes[location.pathname] || location.hash.slice(1)

        if (!targetId) return

        if (targetId === 'home') {
            scrollToTopSmooth()
            return
        }

        scrollToElementSmooth(document.getElementById(targetId))
    }, [location.pathname, location.hash])

    return (
        <DefaultScreen className='z-30'>

            <div className="w-full">
                {/* Home */}
                <Apresentacao />

                {/* Programação */}
                <Programacao />

                {/* Websites e canais */}
                <WebCanais />

                {/* Vídeos e imagens */}
                <VidImagens />

                {/* Currículo */}
                <Curriculo />

                {/* Contatos */}
                <Contatos />

            </div>

        </DefaultScreen>
    )
}

export default Home
