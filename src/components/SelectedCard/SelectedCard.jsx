import React from 'react';

import deleteImg from '../../assets/Frame.png'

const SelectedCard = ({ player,removePlayer }) => {

    console.log(player)

    const handleRemove = () => {
        removePlayer(player)
    }
    return (
        <div className='border-2 mt-4 border-gray-400 p-3 flex justify-between items-center rounded-xl'>
            <div className='flex items-center'>
                <img className='w-[50px] h-[50px] rounded-xl' src={player.player_Image} alt="" />
                <div className='ml-2'>
                    <h1>{player.player_name}</h1>
                    <p className='text-xs'>{player.player_role
}</p>
                </div>

            </div>
            <div onClick={handleRemove}>
                <img src={deleteImg} alt="" />

            </div>
        </div>
    );
};

export default SelectedCard;