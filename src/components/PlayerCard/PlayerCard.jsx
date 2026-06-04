import React from 'react';

import userImg from "../../assets/Player-Icon.png"

import flagImg from "../../assets/Flag.png"

import { useState } from 'react';
import { toast } from 'react-toastify';

const PlayerCard = ({ player, setAvailableBalance, availableBalance,purchasedPlayers,setPurchasedPlayers }) => {
    const [isSelected, setIsSelected] = useState(false);

    const handleSelected = (playerData) => {
        const playerPrice = parseInt(playerData.price);
        if(availableBalance<playerPrice)
        {
            toast("Not Enough Coins!!!");
            return;
        }
        if(purchasedPlayers.length === 6)
        {
            toast("Can't buy more than 6 players");
            return;

        }
        setIsSelected(true);
        setAvailableBalance(availableBalance - playerPrice);

        setPurchasedPlayers([...purchasedPlayers,playerData]);

        toast("player purchased!")
    }
    return (
        <div className="card bg-base-100 shadow-sm p-4">
            <figure>
                <img
                    className='w-[full] h-[300px] object-cover'
                    src={player.player_Image} />
            </figure>
            <div className="mt-4">
                <div className='flex items-center '>
                    <img src={userImg} alt="" />
                    <h2 className="card-title ml-2">{player.player_name}</h2>
                </div>
                <div className='flex justify-between mt-4 border-b-1 border-gray-300 pb-4'>
                    <div className='flex'>
                        <img className='w-[20px] h-[20px]' src={flagImg} alt="" />
                        <span className='ml-2'>{player.player_country}</span>
                    </div>

                    <button className='btn'>{player.player_role}</button>

                </div>

                <div className='flex justify-between font-bold'>
                    <span>{player.rating}</span>
                    <span>5</span>
                </div>

                <div className='flex justify-between mt-4'>
                    <span className='font-bold'>{player.batting_style}</span>
                    <span>{player.bowling_style}</span>
                </div>

                <div className="card-actions mt-4 flex justify-between items-center font-bold">
                    <p className=''>Price: ${player.price}</p>

                    <button disabled={isSelected} onClick={() => {handleSelected(player)}} className="btn">{isSelected === true ? "Selected" : "Choose palyer"}</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;