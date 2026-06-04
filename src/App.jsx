import { Suspense, useState } from 'react'

import { ToastContainer } from 'react-toastify';



import './App.css'

import AvailablePlayers from './components/AvailablePalyers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Navbar from './components/Navbar/Navbar'

const fetchPlayers = async () => {
  const res = await fetch("/Players.json")
  return res.json()
}

const playersPromise = fetchPlayers()

function App() {

  const [toggle, setToggle] = useState(true);

  const [availableBalance, setAvailableBalance] = useState(60000000);

  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  const removePlayer = (p) => {
    const filteredData = purchasedPlayers.filter(ply => ply.player_name !== p.player_name)
    setPurchasedPlayers(filteredData);
    setAvailableBalance(availableBalance + parseInt(p.price))
  }






  return (
    <>

      <Navbar availableBalance={availableBalance}></Navbar>

      <div className='border-2 border-red-500 max-w-[1200px] mx-auto flex justify-between items-center'>
        <h1 className='font-bold text-2xl'>{toggle === true ? "Available Players" : `Selected Players(${purchasedPlayers.length}/6)`}</h1>
        <div className='font-bold'>
          <button onClick={() => setToggle(true)} className={`py-3 px-4 border-1 border-gray-400 rounded-l-2xl border-r-0 ${toggle === true ? "bg-[#E7FE29]" : ""} cursor-pointer`}>Available</button>
          <button onClick={() => setToggle(false)} className={`py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle === false ? "bg-[#E7FE29]" : ""} cursor-pointer`}>selected <span>({purchasedPlayers.length})</span></button>
        </div>
      </div>

      {
        toggle === true ? <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
          <AvailablePlayers setPurchasedPlayers={setPurchasedPlayers} purchasedPlayers={purchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playersPromise={playersPromise}></AvailablePlayers>
        </Suspense> : <SelectedPlayers removePlayer={removePlayer} purchasedPlayers={purchasedPlayers}></SelectedPlayers>

      }



      <ToastContainer />

    </>
  )
}

export default App
