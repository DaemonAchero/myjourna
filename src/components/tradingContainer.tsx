import React, { useState } from "react"

interface TradingComponentProps {
    pnlData: Record<string, string>;
    setPnlData: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

const TradingComponent: React.FC<TradingComponentProps> = ({ pnlData, setPnlData }) => {
    const [currentDate, setCurrentDate] = useState(new Date())

    const month = currentDate.getMonth()
    const years = currentDate.getFullYear()
    const monthShort = currentDate.toLocaleString('en-US', { month: 'short' })
    
    const totalDays = new Date(years, month + 1, 0).getDate();
    const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
    
    const rawFirstDay = new Date(years, month, 1).getDay();
    const paddingDays = rawFirstDay === 0 ? 6 : rawFirstDay - 1;
    const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const getDateKey = (dayNum: number) => {
        const m = String(month + 1).padStart(2, '0')
        const d = String(dayNum).padStart(2, '0')
        return `${years}-${m}-${d}`
    }

    const handleCellBlur = (dayNum: number, value: string | null) => {
        const key = getDateKey(dayNum)
        setPnlData((prev: Record<string, string>) => ({
            ...prev,
            [key]: value || ""
        }))
    }

    // Dynamic Yearly Total across all recorded months of selected year
    const yearlyTotal = Object.entries(pnlData).reduce((acc, [key, val]) => {
        if (key.startsWith(`${years}-`)) {
            const numericVal = parseFloat(val.replace(/[^0-9.-]+/g, "")) || 0
            return acc + numericVal
        }
        return acc
    }, 0)

    return (
        <div className="w-full max-w-[960px] rounded-[12px] flex flex-col gap-4 sm:gap-6 p-3 sm:p-6 mt-2 sm:mt-5 h-fit bg-transparent border-[#ffffff1f] border-[1px] backdrop-blur-2xl">
            <div className="flex justify-between items-center text-sm sm:text-base">
                <div className="font-[TT] font-semibold">
                    <span>PNL Calendar</span>
                </div>
                <div className="flex gap-4 sm:gap-12 items-center">
                    <button type="button" onClick={handlePrevMonth} className="cursor-pointer z-10 p-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><title>arrow-chev-left-solid</title><path fill="#fdf8f4" d="M4.601 8.8a1.273 1.273 0 0 1 0-1.92l6.225-4.639a.636.636 0 0 1 1.015.511v10.175a.636.636 0 0 1-1.015.511z"/></svg>
                    </button>

                    <div className="font-medium whitespace-nowrap">
                        {years} {monthShort}
                    </div>

                    <button type="button" onClick={handleNextMonth} className="cursor-pointer z-10 p-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><title>arrow-chev-right-solid</title><path fill="#fdf8f4" d="M11.402 8.8a1.273 1.273 0 0 0 0-1.92L5.177 2.242a.636.636 0 0 0-1.015.511v10.175a.636.636 0 0 0 1.015.511z"/></svg>
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-1 sm:gap-2">
                <span className="text-xs text-gray-400 font-mono tracking-wider uppercase">{years} Total PNL</span>
                <div className="font-[PP] text-[24px] sm:text-[35px] font-bold">
                    <span className="text-[12px] sm:text-[14px]">{yearlyTotal >= 0 ? "+ " : "- "}</span>
                    ${Math.abs(yearlyTotal).toLocaleString()}
                </div>

                <div 
                    className="w-full h-1 rounded-full mt-1" 
                    style={{ backgroundImage: "linear-gradient(to right, #014bcf, #ffffff)" }}
                />
            </div>

            <div className="w-full grid grid-cols-7 gap-1 sm:gap-2">
                {weekDays.map((dayName) => (
                    <div key={dayName} className="text-center font-semibold text-[10px] sm:text-xs text-gray-400 py-1">
                        {dayName}
                    </div>
                ))}

                {Array.from({ length: paddingDays }).map((_, idx) => (
                    <div key={`pad-${idx}`} className="p-1 sm:p-4" />
                ))}

                {daysArray.map((n) => {
                    const dateKey = getDateKey(n)
                    const savedValue = pnlData[dateKey] || ""

                    return (
                        <div
                            key={n}
                            className="flex flex-col justify-between p-1.5 sm:p-4 rounded-lg gap-1 sm:gap-3 border border-[#ffffff1a] bg-[#ffffff0a] min-h-[48px] sm:min-h-[60px] overflow-hidden"
                        >
                            <span className="text-[10px] sm:text-xs text-gray-400 font-[TT] leading-none">{n}</span>
                            <span
                                className="text-[12px] sm:text-[19px] text-left truncate block w-full focus:outline-none focus:border-0 font-[PP] text-white"
                                contentEditable={true}
                                suppressContentEditableWarning={true}
                                onBlur={(e) => handleCellBlur(n, e.currentTarget.textContent)}
                            >
                                {savedValue}
                            </span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default TradingComponent