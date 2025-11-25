import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Bookmark, ShoppingCart, Download, LogOut, Menu, X, Search } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import DataTable from './DataTable';
import response1 from '../../response1.json';
import response2 from '../../response2.json';

const ITEMS_PER_PAGE = 10;

const CataloguePage = () => {
    const [selectedCategory, setSelectedCategory] = useState('India & States');
    const [selectedDataset, setSelectedDataset] = useState('india');
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { logout, isLoading } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const currentData = selectedDataset === 'india' ? response1 : response2;

    const filteredData = useMemo(() => {
        const dataToFilter = currentData.frequent || [];
        if (!searchQuery) return dataToFilter;
        
        return dataToFilter.filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (item.cat && item.cat.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    }, [searchQuery, currentData]);

    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredData, currentPage]);

    const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

    const handleDatasetChange = (category) => {
        if (category === 'IMF') {
            setSelectedDataset('imf');
        } else if (category === 'India & States') {
            setSelectedDataset('india');
        } else {
            setSelectedDataset('india');
        }
        setSelectedCategory(category);
        setCurrentPage(1);
        setSearchQuery('');
        setSidebarOpen(false); // Close sidebar on mobile after selection
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a1d4d]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Mobile Header */}
            <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
                    >
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                    <h1 className="text-lg font-semibold text-gray-800">Catalogue</h1>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded">
                        <Search size={18} className="text-gray-600" />
                    </button>
                </div>
            </div>

            {/* Mobile Search Bar */}
            <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search datasets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a1d4d] focus:border-transparent"
                    />
                    <Search className="absolute right-3 top-2.5 text-gray-400" size={18} />
                </div>
            </div>

            <Header 
                showSearch={true}
                searchQuery={searchQuery}
                onSearchChange={(e) => setSearchQuery(e.target.value)}
                showUserDropdown={true}
                onLogout={handleLogout}
            />
            
            <div className="flex flex-1 relative">
                {/* Mobile Sidebar Overlay */}
                {sidebarOpen && (
                    <div 
                        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                <Sidebar 
                    selectedCategory={selectedCategory}
                    onCategoryChange={handleDatasetChange}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                <main className="flex-1 p-4 lg:p-6">
                    <div className="bg-white rounded-lg shadow-md">
                        {/* Economic Monitor Bar */}
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 px-4 lg:px-6 py-3 border-b border-gray-200">
                            <h1 className="text-lg lg:text-xl font-semibold text-gray-800">
                                {selectedCategory} - Economic Monitor
                            </h1>
                            <div className="flex items-center justify-between lg:justify-end gap-2 w-full lg:w-auto">
                                <div className="flex items-center text-sm text-gray-600 border border-gray-300 rounded-md px-2 py-1">
                                    Selected <span className="font-bold ml-1">(2)</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button className="p-2 hover:bg-gray-100 rounded hidden sm:inline-block">
                                        <Bookmark size={18} className="text-gray-600" />
                                    </button>
                                    <button className="p-2 hover:bg-gray-100 rounded hidden sm:inline-block">
                                        <ShoppingCart size={18} className="text-gray-600" />
                                    </button>
                                    <button className="p-2 hover:bg-gray-100 rounded">
                                        <Download size={18} className="text-gray-600" />
                                    </button>
                                    <button className="px-3 py-2 bg-[#1a1d4d] text-white rounded text-sm flex items-center gap-2 hover:bg-[#252861] whitespace-nowrap">
                                        <BarChart3 size={16} />
                                        <span className="hidden sm:inline">View Graph</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        {/* Table Section Header */}
                        <div className="px-4 lg:px-6 py-4 border-b border-gray-200">
                            <div className="font-semibold text-gray-800">
                                {selectedCategory} - New Releases ({filteredData.length})
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                                Dataset: {selectedDataset === 'india' ? 'India Dataset' : 'IMF Dataset'}
                            </div>
                        </div>

                        <DataTable 
                            data={paginatedData}
                            selectedDataset={selectedDataset}
                            currentPage={currentPage}
                            totalPages={totalPages}
                            totalItems={filteredData.length}
                            itemsPerPage={ITEMS_PER_PAGE}
                            onPageChange={setCurrentPage}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default CataloguePage;