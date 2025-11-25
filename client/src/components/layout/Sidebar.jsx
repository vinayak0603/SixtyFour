import React, { useState, useCallback } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import CategoryDropdown from '../catalogue/CategoryDropdown';

const Sidebar = ({ selectedCategory, onCategoryChange }) => {
    const [expandedCategories, setExpandedCategories] = useState({});

    const toggleCategory = useCallback((categoryId) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }));
    }, []);

    const homepageCategories = [
        "Banking",
        "Capital Markets", 
        "Climate",
        "Commodity Prices",
        "Energy",
        "External Sector",
        "FX Market", 
        "Foreign Trade",
        "Global indicators",
        "Government Finances"
    ];

    const mainCategories = [
        "India & States",
        "Global Data",
        "BIS", 
        "IMF",
        "World Bank",
        "United Nations"
    ];

    const subCategories = [
        "Australasia",
        "Country Groups",
        "Europe"
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col h-full overflow-y-auto">
            {/* Category Dropdown */}
            <div className="mb-6">
                <CategoryDropdown 
                    selectedCategory={selectedCategory} 
                    onCategoryChange={onCategoryChange} 
                />
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1">
                {/* Homepage Section */}
                <div className="text-xs font-semibold text-gray-500 px-3 pb-1 uppercase tracking-wider">
                    Homepage
                </div>
                {homepageCategories.map((category) => (
                    <button
                        key={category}
                        className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors flex items-center justify-between group"
                    >
                        <span>{category}</span>
                        <ChevronRight 
                            size={14} 
                            className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" 
                        />
                    </button>
                ))}

                <div className="border-t border-gray-200 my-4"></div>

                {/* Category Section */}
                <div className="text-xs font-semibold text-gray-500 px-3 pb-1 uppercase tracking-wider">
                    Category:
                </div>
                
                <div className="space-y-1">
                    {mainCategories.map((category) => (
                        <button
                            key={category}
                            className={`w-full text-left px-3 py-2 text-sm rounded transition-colors flex items-center justify-between ${
                                selectedCategory === category
                                    ? 'text-blue-600 bg-blue-50 font-medium'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                            onClick={() => onCategoryChange(category)}
                        >
                            <span>{category}</span>
                            {category === 'IMF' && (
                                <div className="flex items-center gap-1">
                                    <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">
                                        New
                                    </span>
                                    <ChevronRight size={14} className="text-gray-400" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Sub Categories */}
                <div className="space-y-1 mt-4">
                    {subCategories.map((category) => (
                        <button 
                            key={category}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors group"
                        >
                            <ChevronRight 
                                size={14} 
                                className="text-gray-400 transition-transform group-hover:translate-x-0.5" 
                            />
                            <span>{category}</span>
                        </button>
                    ))}
                </div>

                {/* Recently Viewed Section */}
                <div className="mt-8">
                    <div className="text-xs font-semibold text-gray-500 px-3 pb-1 uppercase tracking-wider">
                        Recently Viewed
                    </div>
                    <div className="space-y-1 mt-2">
                        {[
                            "GDP Growth Rate",
                            "Inflation Data",
                            "Employment Statistics"
                        ].map((item) => (
                            <button
                                key={item}
                                className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors flex items-center gap-2"
                            >
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="truncate">{item}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Favorites Section */}
                <div className="mt-6">
                    <div className="text-xs font-semibold text-gray-500 px-3 pb-1 uppercase tracking-wider">
                        Favorites
                    </div>
                    <div className="space-y-1 mt-2">
                        {[
                            "Market Indicators",
                            "Economic Calendar"
                        ].map((item) => (
                            <button
                                key={item}
                                className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors flex items-center gap-2"
                            >
                                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                <span className="truncate">{item}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Footer Section */}
            <div className="mt-auto pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 px-3 pb-2">
                    Data last updated: Today
                </div>
                <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors">
                    Need Help?
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;