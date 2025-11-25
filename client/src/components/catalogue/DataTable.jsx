import React, { useState } from 'react';
import { Bookmark, Plus, BarChart3, MoreVertical, ChevronDown, ChevronUp } from 'lucide-react';
import { getDisplayValues, getCoverageBadges } from '../../utils/dataHelpers';

const DataTable = ({ data, selectedDataset, onPageChange, currentPage, totalPages, totalItems, itemsPerPage }) => {
    const [expandedRow, setExpandedRow] = useState(null);

    const toggleRowExpansion = (index) => {
        setExpandedRow(expandedRow === index ? null : index);
    };

    const getPaginationNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;
        
        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);
            
            let start = Math.max(2, currentPage - 1);
            let end = Math.min(totalPages - 1, currentPage + 1);
            
            if (currentPage <= 3) {
                end = 4;
            }
            
            if (currentPage >= totalPages - 2) {
                start = totalPages - 3;
            }
            
            if (start > 2) {
                pages.push('...');
            }
            
            for (let i = start; i <= end; i++) {
                pages.push(i);
            }
            
            if (end < totalPages - 1) {
                pages.push('...');
            }
            
            pages.push(totalPages);
        }
        
        return pages;
    };

    // Mobile Card View
    const MobileCardView = () => (
        <div className="lg:hidden space-y-3 p-4">
            {data.map((item, index) => {
                const displayValues = getDisplayValues(item, selectedDataset);
                const coverageBadges = getCoverageBadges(index);

                return (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-lg shadow-sm">
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex-1">
                                    <h3 className="text-sm font-semibold text-gray-900 mb-1">
                                        {displayValues.title}
                                    </h3>
                                    <p className="text-xs text-blue-600 mb-2">{displayValues.category}</p>
                                </div>
                                <button 
                                    onClick={() => toggleRowExpansion(index)}
                                    className="p-1 hover:bg-gray-100 rounded text-gray-600 ml-2"
                                >
                                    {expandedRow === index ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                </button>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                                <div>
                                    <span className="text-gray-600 text-xs">Range:</span>
                                    <div className="font-medium">{displayValues.range}</div>
                                    <div className="text-xs text-gray-500">{displayValues.frequency}</div>
                                </div>
                                <div>
                                    <span className="text-gray-600 text-xs">Unit:</span>
                                    <div className="font-medium">{displayValues.unit}</div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center">
                                <div className="flex gap-1.5">
                                    {coverageBadges.map((badge, i) => (
                                        <span key={i} className={`px-2 py-0.5 ${badge.color} text-xs rounded font-medium`}>
                                            {badge.label}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1">
                                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600">
                                        <Bookmark size={14} />
                                    </button>
                                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600">
                                        <BarChart3 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {expandedRow === index && (
                            <div className="border-t border-gray-200 p-4 bg-gray-50">
                                <div className="text-sm text-gray-600 mb-2">Additional Details:</div>
                                <div className="flex gap-2">
                                    <button className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm hover:bg-gray-50 flex items-center justify-center gap-1">
                                        <Plus size={14} />
                                        Add to Collection
                                    </button>
                                    <button className="flex-1 bg-[#1a1d4d] text-white rounded px-3 py-2 text-sm hover:bg-[#252861] flex items-center justify-center gap-1">
                                        <BarChart3 size={14} />
                                        View Graph
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );

    return (
        <div className="bg-white rounded-lg shadow-md">
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
                <table className="w-full min-w-[1000px]">
                    <thead className="border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-1/2">
                                Title
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-1/6">
                                Range
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-1/12">
                                Unit
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-1/6">
                                Coverage
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider w-1/12">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {data.map((item, index) => {
                            const displayValues = getDisplayValues(item, selectedDataset);
                            const coverageBadges = getCoverageBadges(index);

                            return (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-3.5">
                                        <div className="text-sm font-medium text-gray-900">{displayValues.title}</div>
                                        <div className="text-xs text-blue-600 mt-0.5">{displayValues.category}</div>
                                    </td>
                                    <td className="px-6 py-3.5">
                                        <div className="text-sm text-gray-700">{displayValues.range}</div>
                                        <div className="text-xs text-gray-500 mt-0.5">{displayValues.frequency}</div>
                                    </td>
                                    <td className="px-6 py-3.5">
                                        <span className="text-sm text-gray-700">{displayValues.unit}</span>
                                    </td>
                                    <td className="px-6 py-3.5">
                                        <div className="flex gap-1.5">
                                            {coverageBadges.map((badge, i) => (
                                                <span key={i} className={`px-2 py-0.5 ${badge.color} text-xs rounded font-medium`}>
                                                    {badge.label}
                                                </span>
                                            ))}
                                            {coverageBadges.length === 0 && (
                                                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded font-medium">N</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-3.5">
                                        <div className="flex items-center gap-0.5">
                                            <button className="p-1 hover:bg-gray-100 rounded text-gray-600">
                                                <Bookmark size={14} />
                                            </button>
                                            <button className="p-1 hover:bg-gray-100 rounded text-gray-600">
                                                <Plus size={14} /> 
                                            </button>
                                            <button className="p-1 hover:bg-gray-100 rounded text-gray-600">
                                                <BarChart3 size={14} />
                                            </button>
                                            <button className="p-1 hover:bg-gray-100 rounded text-gray-600">
                                                <MoreVertical size={14} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <MobileCardView />

            {/* Pagination */}
            <div className="px-4 lg:px-6 py-4 border-t border-gray-200 flex flex-col lg:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600 text-center lg:text-left">
                    Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                    {/* Mobile pagination info */}
                    <div className="lg:hidden text-xs text-gray-500 text-center w-full">
                        Page {currentPage} of {totalPages}
                    </div>
                    
                    <div className="flex items-center gap-2 justify-center w-full lg:w-auto">
                        <button
                            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed min-w-[80px]"
                        >
                            Previous
                        </button>
                        
                        <div className="hidden sm:flex items-center gap-1">
                            {getPaginationNumbers().map((page, index) => (
                                <button
                                    key={index}
                                    onClick={() => typeof page === 'number' && onPageChange(page)}
                                    disabled={page === '...'}
                                    className={`px-3 py-1.5 border text-sm rounded min-w-[40px] ${
                                        page === currentPage
                                            ? 'bg-[#1a1d4d] text-white border-[#1a1d4d]'
                                            : page === '...'
                                            ? 'border-transparent text-gray-500 cursor-default'
                                            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>

                        {/* Simple mobile pagination */}
                        <div className="sm:hidden flex items-center gap-2">
                            <span className="text-sm text-gray-600">
                                {currentPage} / {totalPages}
                            </span>
                        </div>
                        
                        <button
                            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed min-w-[80px]"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DataTable;