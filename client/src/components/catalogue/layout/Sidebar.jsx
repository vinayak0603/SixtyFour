import React from 'react';
import { X, ChevronDown, ChevronRight } from 'lucide-react';

const Sidebar = ({ selectedCategory, onCategoryChange, isOpen, onClose }) => {
    const categories = ["India & States", "Global Data", "BIS", "IMF", "World Bank", "United Nations"];

    return (
        <>
            {/* Mobile Sidebar */}
            <div className={`
                fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out
                lg:static lg:transform-none lg:w-64 lg:block
                ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                {/* Mobile Header */}
                <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800">Categories</h2>
                    <button 
                        onClick={onClose}
                        className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-4">
                    <div className="mb-6">
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                            Main Categories
                        </div>
                        <div className="space-y-1">
                            {categories.map((category, index) => (
                                <button
                                    key={index}
                                    onClick={() => onCategoryChange(category)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        category === selectedCategory
                                            ? 'bg-[#1a1d4d] text-white'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                            Regions
                        </div>
                        <div className="space-y-1">
                            <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 flex items-center justify-between">
                                <span>Australasia</span>
                                <ChevronRight size={16} />
                            </button>
                            <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 flex items-center justify-between">
                                <span>Country Groups</span>
                                <ChevronRight size={16} />
                            </button>
                            <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 flex items-center justify-between">
                                <span>Europe</span>
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;