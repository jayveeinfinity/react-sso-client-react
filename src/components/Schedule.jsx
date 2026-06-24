export default function Schedule() {
    return (
        <>
            <Hero />
            <div className='bg-[#1d1735] h-full w-full pb-10'>
                <CalendarList />
            </div>
        </>
    );
}

function Hero() {
    return (
        <div className="h-65 w-full bg-linear-to-br from-[#1d1735] to-[#7749f1] bg-[url('https://static.tildacdn.com/tild6665-3064-4661-a164-646533373666/sch_main.svg')] bg-cover bg-center">
            <div className="w-full flex items-center justify-center py-24">
                <h1 className="text-white font-bold text-6xl">Schedule</h1>
            </div>
        </div>
    );
}

function CalendarList() {
    return (
        <>
            <div className="max-w-screen-2xl mx-auto">
                <CardItem />
            </div>
        </>
    );
}

function CardItem() {
    return (
        <div className="bg-[#CFE2F1] rounded-md p-5 transition-shadow duration-300 hover:shadow-lg cursor-pointer">
            <a href="/game/?gameId=1073664&amp;tag=ipbl-66-m-pro-a" className="calendar-last-widget__link">
                <div className="flex flex-col items-center">
                    <div className="calendar-last-widget__full-name">
                        <font>
                            <font>Pro Division. Man. A</font>
                        </font>
                    </div>
                    <div className="flex flex-row w-full">
                        <div className="calendar-last-widget__date">
                            <font>
                                <font>June 18, 6:00 AM</font>
                            </font>
                        </div>
                        <div className="flex flex-row">
                            <div className="flex flex-row">
                                <div className="calendar-last-widget__team-name">
                                    <font>
                                        <font>ST.PETERSBURG</font>
                                    </font>
                                </div>
                                <img src="https://img.infobasket.su/logo/62398.png" alt="ST.PETERSBURG" className="size-20" />
                            </div>
                            <div className="calendar-last-widget__score">
                                <span className="calendar-last-widget__score-value calendar-last-widget__score-value--first">
                                    <font>
                                        <font>0</font>
                                    </font>
                                </span>
                                <div className="size-10">
                                    <img src="https://api1.ipbl.pro/ui/icons/bill.svg" alt="" className="size-10" />
                                </div>
                                <span className="calendar-last-widget__score-value calendar-last-widget__score-value--second">
                                    <font>
                                        <font>0</font>
                                    </font>
                                </span> 
                            </div>
                            <div className="flex flex-row">
                                <img src="https://img.infobasket.su/logo/62397.png" alt="SOCHI" className="size-20" />
                                <div className="calendar-last-widget__team-name">
                                    <font>
                                        <font>SOCHI</font>
                                    </font>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>
        </div>
    );
}