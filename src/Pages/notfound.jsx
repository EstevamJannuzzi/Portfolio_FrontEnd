import React from "react";
import DefaultScreen from '../assets/Components/DefaultScreen.jsx'
import Title from '../assets/Components/Title.jsx'

const NotFound = () => {
    return (
        <DefaultScreen className='z-30'>
            <div className="w-full overflow-x-clip">
                <div className='flex flex-col items-center justify-center gap-6 mb-80'>
                    <Title
                        text="ERRO 404"
                        size="text-[20px] sm:text-[32px] lg:text-[36px] xl:text-[50px]"
                        color="text-yellow"
                    />
                    <Title
                        text="Página não encontrada"
                        size="text-[18px] sm:text-[38px] lg:text-[42px] xl:text-[56px]"
                        fontWeight="font-normal"
                        font="font-text"
                    />
                </div>
            </div>
        </DefaultScreen>
    );
};

export default NotFound;