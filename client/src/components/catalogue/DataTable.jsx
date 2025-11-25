import React from 'react';
import { Bookmark, Plus, BarChart3, MoreVertical } from 'lucide-react';
import { getDisplayValues, getCoverageBadges } from '../../utils/dataHelpers';

const DataTable = ({ data, selectedDataset, onPageChange, currentPage, totalPages, totalItems, itemsPerPage }) => {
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

    return (
        <div className="bg-white rounded-lg shadow-md">
            <div className="overflow-x-auto">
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

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                    Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>
                    
                    {getPaginationNumbers().map((page, index) => (
                        <button
                            key={index}
                            onClick={() => typeof page === 'number' && onPageChange(page)}
                            disabled={page === '...'}
                            className={`px-3 py-1 border text-sm rounded ${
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
                    
                    <button
                        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DataTable;