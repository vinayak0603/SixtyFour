import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Bookmark, ShoppingCart, Download, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Header from '../layout/Header';
import Sidebar from '../layout/Sidebar';
import DataTable from './DataTable';
import response1 from '../../response1.json';
import response2 from '../../response2.json';

const ITEMS_PER_PAGE = 10;

const CataloguePage = () => {
    const [selectedCategory, setSelectedCategory] = useState('India & States');
    const [selectedDataset, setSelectedDataset] = useState('india');
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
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
            <Header 
                showSearch={true}
                searchQuery={searchQuery}
                onSearchChange={(e) => setSearchQuery(e.target.value)}
                showUserDropdown={true}
                onLogout={handleLogout}
            />
            
            <div className="flex flex-1">
                <Sidebar 
                    selectedCategory={selectedCategory}
                    onCategoryChange={handleDatasetChange}
                />

                <main className="flex-1 p-6">
                    <div className="bg-white rounded-lg shadow-md">
                        {/* Economic Monitor Bar */}
                        <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200">
                            <h1 className="text-xl font-semibold text-gray-800">
                                {selectedCategory} - Economic Monitor
                            </h1>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center text-sm text-gray-600 border border-gray-300 rounded-md px-2 py-1">
                                    Selected <span className="font-bold ml-1">(2)</span>
                                </div>
                                <button className="p-2 hover:bg-gray-100 rounded"><Bookmark size={18} className="text-gray-600" /></button>
                                <button className="p-2 hover:bg-gray-100 rounded"><ShoppingCart size={18} className="text-gray-600" /></button>
                                <button className="p-2 hover:bg-gray-100 rounded"><Download size={18} className="text-gray-600" /></button>
                                <button className="px-4 py-2 bg-[#1a1d4d] text-white rounded text-sm flex items-center gap-2 hover:bg-[#252861] whitespace-nowrap">
                                    <BarChart3 size={16} />
                                    View Graph
                                </button>
                            </div>
                        </div>
                        
                        {/* Table Section Header */}
                        <div className="px-6 py-4 border-b border-gray-200">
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