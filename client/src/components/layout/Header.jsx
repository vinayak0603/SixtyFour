import React from 'react';
import { BarChart3, Search, User, Download, ShoppingCart, LogOut } from 'lucide-react';

const Header = ({ showSearch = false, onSearchChange, searchQuery, showUserDropdown = false, onLogout }) => {
    return (
        <header className="bg-[#1a1d4d] text-white px-6 py-3 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <BarChart3 size={20} />
                    </div>
                    <div>
                        <div className="font-bold text-lg">IndiaDataHub</div>
                        <div className="text-xs opacity-80">Data | Analytics | Intelligence</div>
                    </div>
                </div>
                
                {showSearch && (
                    <div className="relative hidden md:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search for data and analytics"
                            value={searchQuery}
                            onChange={onSearchChange}
                            className="pl-10 pr-4 py-2 w-[400px] rounded-md text-gray-800 text-sm focus:outline-none"
                        />
                    </div>
                )}
            </div>
            
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-300">
                    <button className="p-1 hover:bg-[#252861] rounded"><Search size={20} /></button>
                    <button className="p-1 hover:bg-[#252861] rounded"><Download size={20} /></button>
                    <button className="p-1 hover:bg-[#252861] rounded"><ShoppingCart size={20} /></button>
                </div>

                <button className="text-sm hover:text-blue-300 hidden sm:block">Database</button>
                <button className="text-sm hover:text-blue-300 hidden sm:block">Calendar</button>
                <button className="text-sm hover:text-blue-300 hidden sm:block">Help</button>

                {showUserDropdown && (
                    <div className="relative group">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer">
                            <User size={18} className="text-gray-700" />
                        </div>
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                            <div className="px-4 py-2 text-sm text-gray-700 border-b">
                                vinayakandhere4@gmail.com
                            </div>
                            <button
                                onClick={onLogout}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;