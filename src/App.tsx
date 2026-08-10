import React, { useState, useEffect } from "react"
import bg_Bottom from "./assets/images/bg_bottom.png"
import TradingComponent from "./components/tradingContainer" 

const STORAGE_KEY = "pnl_calendar_data"

const App = () => {
  const [pnlData, setPnlData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : {}
  })
  const [memoryUsed, setMemoryUsed] = useState("0 B")
  const calculateMemoryUsage = (data: string) => {
    const jsonString = JSON.stringify(data)
    const bytes = new Blob([jsonString]).size
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pnlData))
    setMemoryUsed(calculateMemoryUsage(pnlData))
  }, [pnlData])

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear all PNL calendar data?")) {
      localStorage.removeItem(STORAGE_KEY)
      setPnlData({})
    }
  }

  return (
    <>
      <div className="text-white flex flex-col justify-center items-center bg-[#000000] w-full min-h-screen font-[TT] relative overflow-hidden px-4 py-8 sm:px-6 md:px-8">

        <div className="w-full justify-between cursor-pointer text-white/45 z-20 top-5 px-4 flex absolute">
          <div>
            Memory {memoryUsed} / 5MB
          </div>
          <button type="button" onClick={handleReset} className="hover:text-white transition-colors">
            <u>Reset</u>
          </button>
        </div>
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img 
            src={bg_Bottom} 
            className="object-cover absolute bottom-0 left-0 w-full h-full sm:scale-110 md:scale-125 origin-bottom opacity-80" 
            alt="background pattern" 
          />
        </div>

        <div className="z-10 flex flex-col items-center gap-6 sm:gap-8 w-full max-w-[960px]">
          <h1 className="text-[28px] sm:text-[36px] md:text-[40px] font-bold mt-2 sm:mt-4 text-center tracking-wide">
            Trading Journal .
          </h1>
          
          <TradingComponent pnlData={pnlData} setPnlData={setPnlData} />
        </div>
      </div>
    </>
  )
}

export default App