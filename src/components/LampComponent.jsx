import lampOn from './assets/yellow_lamp.png'
import lampOff from './assets/white_lamp.png'
import { useState } from 'react'


export default function LampComponent() {

  const [isOn, setIsOn] = useState(false)
  
  function toggleLamp(){
    setIsOn((prevState) => !prevState)
  }
  return (
    <>
     <img src={isOn === true ? lampOn : lampOff } alt="" />
     <button onClick={toggleLamp}>Toggle {isOn === true ? 'off' : 'on'}</button>
    </>
  )
}