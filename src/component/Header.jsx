import { useState } from "react";

const Header = ({ onSearch }) => {
    const [searchQuery, setSearchQuery] = useState('');
    return (
        <div className="p-4 bg-black flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <div className="text-[20px] uppercase font-bold text-red-600">
                    <a href="#" >Movie</a>
                </div>
                <nav className="flex items-center space-x-4 text-[14px]">
                    <a href="#" className="text-white">Home</a>
                    <a href="#" className="text-white">About</a>
                    <a href="#" className="text-white">Contact</a>
                </nav>
            </div>
            <div className="flex items-center space-x-4">
                <input type='text' placeholder="Search..." className="p-2 rounded bg-white text-black w-50" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button className="bg-red-600  text-white p-1 hover:bg-red-700 cursor-pointer rounded-md px-2 py-1" onClick={() => onSearch(searchQuery)}>Search</button>
            </div>
        </div>
    )
}

export default Header
