import React, { useState } from 'react'
import { X } from 'lucide-react'
import { assetUrl } from '../../utils/paths.js'

const PopUp = () => {
    const [isOpen, setIsOpen] = useState(true)

    if (!isOpen) {
        return null
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue/80 p-4">
            <div className="relative max-h-[90vh] max-w-[90vw]">
                <img
                    src={assetUrl('pics/Natal2026.webp')}
                    alt="Popup de Natal 2026"
                    className="max-h-[50vh] max-w-[50vw] object-contain drop-shadow-[0_0_24px_var(--light-blue)]"
                />
                <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Fechar popup"
                    className="absolute top-3 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white text-white transition-colors hover:text-light-blue hover:bg-white focus:outline-none focus:ring-2 focus:ring-light-blue focus:ring-offset-2"
                >
                    <X size={24} />
                </button>
            </div>
        </div>
    )
}

export default PopUp
