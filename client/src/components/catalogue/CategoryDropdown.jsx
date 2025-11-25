import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

const CategoryDropdown = ({ selectedCategory, onCategoryChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const categories = ["India & States", "Global Data", "BIS", "IMF", "World Bank", "United Nations"];

    return (
        <div className="relative z-10 w-full">
            <div className="bg-white border border-gray-300 rounded-md p-2 shadow-sm cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <label className="text-xs text-gray-500 block">Category:</label>
                <div className="flex justify-between items-center">
                    <span className="font-semibold text-sm text-gray-800">{selectedCategory}</span>
                    <ChevronDown size={16} className="text-gray-600" />
                </div>
            </div>

            {isOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl w-[200px] text-sm py-1">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className={`px-4 py-2 hover:bg-gray-100 cursor-pointer ${cat === selectedCategory ? 'bg-blue-50 text-[#1a1d4d] font-medium' : 'text-gray-700'}`}
                            onClick={() => {
                                onCategoryChange(cat);
                                setIsOpen(false);
                            }}
                        >
                            {cat}
                        </div>
                    ))}
                    <div className="pt-2 mt-2 border-t border-gray-200">
                        <div className="flex items-center px-4 py-1 text-gray-700">
                            <ChevronRight size={14} className="mr-1" />
                            Australasia
                        </div>
                        <div className="flex items-center px-4 py-1 text-gray-700">
                            <ChevronRight size={14} className="mr-1" />
                            Country Groups
                        </div>
                        <div className="flex items-center px-4 py-1 text-gray-700">
                            <ChevronRight size={14} className="mr-1" />
                            Europe
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoryDropdown;