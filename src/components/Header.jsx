export default function Header() {
    return (
        <div className="w-full bg-[#1d1735]">
            <div className="px-20 max-w-screen-5xl mx-auto flex justify-between items-center">
                <div>
                    <img className="size-20" src="https://static.tildacdn.com/tild6438-3764-4566-b966-623630326135/logo.svg" />
                </div>
                <ul className="flex space-x-4">
                    <li className="text-white font-normal text-lg hover:text-[#fa401f] transition-all duration-300 cursor-pointer">Divisions</li>
                    <li className="text-white font-normal text-lg hover:text-[#fa401f] transition-all duration-300 cursor-pointer">Statistics</li>
                    <li className="text-white font-normal text-lg hover:text-[#fa401f] transition-all duration-300 cursor-pointer">Schedule</li>
                    <li className="text-white font-normal text-lg hover:text-[#fa401f] transition-all duration-300 cursor-pointer">News</li>
                    <li className="text-white font-normal text-lg hover:text-[#fa401f] transition-all duration-300 cursor-pointer">Projects</li>
                    <li className="text-white font-normal text-lg hover:text-[#fa401f] transition-all duration-300 cursor-pointer">About the league</li>
                </ul>
            </div>
        </div>
    );
}   