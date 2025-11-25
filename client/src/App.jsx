import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { BarChart3, Search, User, ChevronDown, ChevronRight, Bookmark, Download, ShoppingCart, Share2, MoreVertical, Plus, LogOut} from 'lucide-react';
// 
import response1 from './response1.json';
import response2 from './response2.json';
// 

const ITEMS_PER_PAGE = 10;

// Auth context to manage login state
const AuthContext = React.createContext();

const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(true); // Add loading state

    // Check localStorage on component mount
    useEffect(() => {
        const savedLoginState = localStorage.getItem('isLoggedIn');
        if (savedLoginState === 'true') {
            setIsLoggedIn(true);
        }
        setIsLoading(false); // Set loading to false after check
    }, []);

    const login = () => {
        setIsLoggedIn(true);
        localStorage.setItem('isLoggedIn', 'true');
    };

    const logout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem('isLoggedIn');
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

const useAuth = () => {
    const context = React.useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

// Protected Route component
const ProtectedRoute = ({ children }) => {
    const { isLoggedIn, isLoading } = useAuth();
    
    // Show loading spinner or nothing while checking auth state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a1d4d]"></div>
            </div>
        );
    }
    
    return isLoggedIn ? children : <Navigate to="/login" replace />;
};

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, isLoggedIn, isLoading } = useAuth();
    const navigate = useNavigate();

    // Redirect if already logged in
    useEffect(() => {
        if (!isLoading && isLoggedIn) {
            navigate('/dashboard');
        }
    }, [isLoggedIn, isLoading, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Hardcoded login for demo
        if (email === 'vinayakandhere4@gmail.com' && password === 'admin123') {
            login();
            setError('');
            navigate('/dashboard');
        } else {
            setError('Invalid email or password');
        }
    };

    // Show loading while checking auth state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a1d4d]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header */}
            <header className="bg-[#1a1d4d] text-white px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <BarChart3 size={20} />
                    </div>
                    <div>
                        <div className="font-bold text-lg">IndiaDataHub</div>
                        <div className="text-xs opacity-80">Data | Analytics | Intelligence</div>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <button className="text-sm hover:text-blue-300">Database</button>
                    <button className="text-sm hover:text-blue-300">Calendar</button>
                    <button className="text-sm hover:text-blue-300">Help</button>
                    <button className="text-sm flex items-center gap-1 hover:text-blue-300">
                        <User size={16} />
                        Login
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1a1d4d] rounded-full mb-4">
                            <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center">
                                <User className="text-white" size={24} />
                            </div>
                        </div>
                        <h1 className="text-2xl font-semibold text-gray-800">Sign in</h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <input
                                type="email"
                                placeholder="Email Address *"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-base"
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="password"
                                placeholder="Password *"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-base"
                                required
                            />
                        </div>
                        {error && (
                            <div className="text-red-600 text-sm text-center">{error}</div>
                        )}
                        <button
                            type="submit"
                            className="w-full bg-[#1a1d4d] text-white py-3.5 rounded-md font-semibold hover:bg-[#252861] transition-colors text-base cursor-pointer"
                        >
                            Sign In
                        </button>
                    </form>
                    <div className="mt-4 text-center text-sm">
                        <p>Email: vinayakandhere4@gmail.com</p>
                        <p>Pass: admin123</p>
                    </div>
                    <div className="mt-4 text-center text-sm">
                        <a href="#" className="text-blue-600 hover:underline mr-4">Forgot password?</a>
                        <a href="#" className="text-blue-600 hover:underline">Don't have an account? Sign Up</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CataloguePage = () => {
    const [selectedCategory, setSelectedCategory] = useState('India & States');
    const [selectedDataset, setSelectedDataset] = useState('india');
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedCategories, setExpandedCategories] = useState({});
    const { logout, isLoading } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Show loading while checking auth state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a1d4d]"></div>
            </div>
        );
    }

    // Get current data based on selected dataset
    const currentData = selectedDataset === 'india' ? response1 : response2;

    // Convert categories object to array for rendering
    const categoriesArray = useMemo(() => {
        if (selectedDataset === 'india') {
            // For response1, convert the object to array format
            if (currentData.categories && typeof currentData.categories === 'object') {
                return Object.keys(currentData.categories).map(key => ({
                    id: key,
                    name: key,
                    hasChildren: Object.keys(currentData.categories[key]).length > 0
                }));
            }
        } else {
            // For response2, it's already an array
            return currentData.categories || [];
        }
        // Fallback to empty array
        return [];
    }, [currentData, selectedDataset]);

    // Memoized filtered and paginated data for performance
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

    // Generate pagination numbers with ellipsis
    const getPaginationNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;
        
        if (totalPages <= maxVisiblePages) {
            // Show all pages if total pages are less than or equal to maxVisiblePages
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);
            
            // Calculate start and end of visible pages
            let start = Math.max(2, currentPage - 1);
            let end = Math.min(totalPages - 1, currentPage + 1);
            
            // Adjust if we're at the beginning
            if (currentPage <= 3) {
                end = 4;
            }
            
            // Adjust if we're at the end
            if (currentPage >= totalPages - 2) {
                start = totalPages - 3;
            }
            
            // Add ellipsis after first page if needed
            if (start > 2) {
                pages.push('...');
            }
            
            // Add middle pages
            for (let i = start; i <= end; i++) {
                pages.push(i);
            }
            
            // Add ellipsis before last page if needed
            if (end < totalPages - 1) {
                pages.push('...');
            }
            
            // Always show last page
            pages.push(totalPages);
        }
        
        return pages;
    };

    const toggleCategory = useCallback((categoryId) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }));
    }, []);

    const handleDatasetChange = (category) => {
        // Set dataset based on category selection
        if (category === 'IMF') {
            setSelectedDataset('imf');
        } else if (category === 'India & States') {
            setSelectedDataset('india');
        } else {
            // For other categories, default to india dataset
            setSelectedDataset('india');
        }
        setSelectedCategory(category);
        setCurrentPage(1);
        setSearchQuery('');
    };

    // Helper function to get display values for table
    const getDisplayValues = (item) => {
        if (selectedDataset === 'india') {
            // For India dataset
            return {
                title: item.title,
                category: item.cat || item.subCat || 'N/A',
                range: getRangeForItem(item),
                frequency: item.freq,
                unit: item.unit,
                coverage: {
                    state: false,
                    national: true,
                    district: false
                }
            };
        } else {
            // For IMF dataset
            return {
                title: item.title,
                category: item.category,
                range: item.range,
                frequency: item.frequency,
                unit: item.unit,
                coverage: item.coverage || {
                    state: false,
                    national: true,
                    district: false
                }
            };
        }
    };

    // Helper function to get range based on item data
    const getRangeForItem = (item) => {
        if (item.title.includes("NREGA")) return "Apr 2011 – Mar 2024";
        if (item.title.includes("Micro ATMs")) return "April 2011 – Mar 2024";
        return "Jan 2011 – Apr 2024";
    };

    // Category Dropdown Component
    const CategoryDropdown = ({ selectedCategory, setSelectedCategory }) => {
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

                {/* Dropdown Menu */}
                {isOpen && (
                    <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl w-[200px] text-sm py-1">
                        {categories.map((cat, index) => (
                            <div
                                key={index}
                                className={`px-4 py-2 hover:bg-gray-100 cursor-pointer ${cat === selectedCategory ? 'bg-blue-50 text-[#1a1d4d] font-medium' : 'text-gray-700'}`}
                                onClick={() => {
                                    handleDatasetChange(cat);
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

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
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
                    {/* Search Bar */}
                    <div className="relative hidden md:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search for data and analytics"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2 w-[400px] rounded-md text-gray-800 text-sm focus:outline-none"
                        />
                    </div>
                </div>
                {/* Right-side Icons/Links */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-gray-300">
                        <button className="p-1 hover:bg-[#252861] rounded"><Search size={20} /></button>
                        <button className="p-1 hover:bg-[#252861] rounded"><Download size={20} /></button>
                        <button className="p-1 hover:bg-[#252861] rounded"><ShoppingCart size={20} /></button>
                    </div>

                    <button className="text-sm hover:text-blue-300 hidden sm:block">Database</button>
                    <button className="text-sm hover:text-blue-300 hidden sm:block">Calendar</button>
                    <button className="text-sm hover:text-blue-300 hidden sm:block">Help</button>

                    {/* User dropdown with logout option */}
                    <div className="relative group">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer">
                            <User size={18} className="text-gray-700" />
                        </div>
                        {/* Dropdown menu */}
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                            <div className="px-4 py-2 text-sm text-gray-700 border-b">
                                vinayakandhere4@gmail.com
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>
            
            <div className="flex flex-1">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
                    <div className="mb-6">
                        <CategoryDropdown 
                            selectedCategory={selectedCategory} 
                            setSelectedCategory={setSelectedCategory} 
                        />
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 space-y-1 overflow-y-auto">
                        <div className="text-xs font-semibold text-gray-500 px-3 pb-1 uppercase tracking-wider">
                            Homepage
                        </div>
                        {[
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
                        ].map((category) => (
                            <button
                                key={category}
                                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
                            >
                                {category}
                            </button>
                        ))}

                        <div className="border-t border-gray-200 my-4"></div>

                        <div className="text-xs font-semibold text-gray-500 px-3 pb-1 uppercase tracking-wider">
                            Category:
                        </div>
                        
                        <div className="space-y-1">
                            <button className={`w-full text-left px-3 py-2 text-sm font-medium rounded ${
                                selectedCategory === 'IMF' 
                                    ? 'text-blue-600 bg-blue-50' 
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}>
                                IMF
                            </button>
                            {[
                                "India & States",
                                "Global Data",
                                "BIS", 
                                "World Bank",
                                "United Nations"
                            ].map((category) => (
                                <button
                                    key={category}
                                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                                        selectedCategory === category
                                            ? 'text-blue-600 bg-blue-50 font-medium'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                    onClick={() => handleDatasetChange(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-1 mt-4">
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors">
                                <ChevronRight size={14} />
                                Australasia
                            </button>
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors">
                                <ChevronRight size={14} />
                                Country Groups
                            </button>
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors">
                                <ChevronRight size={14} />
                                Europe
                            </button>
                        </div>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6">
                    <div className="bg-white rounded-lg shadow-md">
                        {/* Economic Monitor Bar */}
                        <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200">
                            <h1 className="text-xl font-semibold text-gray-800">
                                {selectedCategory} - Economic Monitor
                            </h1>
                            <div className="flex items-center gap-2">
                                {/* Selected (2) indicator */}
                                <div className="flex items-center text-sm text-gray-600 border border-gray-300 rounded-md px-2 py-1">
                                    Selected <span className="font-bold ml-1">(2)</span>
                                </div>
                                {/* Icons on the right */}
                                <button className="p-2 hover:bg-gray-100 rounded"><Bookmark size={18} className="text-gray-600" /></button>
                                <button className="p-2 hover:bg-gray-100 rounded"><ShoppingCart size={18} className="text-gray-600" /></button>
                                <button className="p-2 hover:bg-gray-100 rounded"><Download size={18} className="text-gray-600" /></button>
                                {/* View Graph button */}
                                <button className="px-4 py-2 bg-[#1a1d4d] text-white rounded text-sm flex items-center gap-2 hover:bg-[#252861] whitespace-nowrap">
                                    <BarChart3 size={16} />
                                    View Graph
                                </button>
                            </div>
                        </div>
                        
                        {/* Table Section */}
                        <div className="overflow-x-auto">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <div className="font-semibold text-gray-800">
                                    {selectedCategory} - New Releases ({filteredData.length})
                                </div>
                                <div className="text-sm text-gray-600 mt-1">
                                    Dataset: {selectedDataset === 'india' ? 'India Dataset' : 'IMF Dataset'}
                                </div>
                            </div>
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
                                    {paginatedData.map((item, index) => {
                                        const displayValues = getDisplayValues(item);
                                        // Mock coverage badges to match the screenshot
                                        let coverageBadges = [];
                                        if (index === 0) coverageBadges = [
                                            { label: 'S', color: 'bg-pink-100 text-pink-700' }, 
                                            { label: 'R', color: 'bg-orange-100 text-orange-700' }
                                        ];
                                        if (index === 1) coverageBadges = [
                                            { label: 'N', color: 'bg-blue-100 text-blue-700' }
                                        ];
                                        if (index === 3) coverageBadges = [
                                            { label: 'D', color: 'bg-red-100 text-red-700' }
                                        ];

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
                                                        {/* Default N badge if no specific badges */}
                                                        {coverageBadges.length === 0 && (
                                                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded font-medium">N</span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-3.5">
                                                    {/* Actions Icons */}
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
                                Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} of {filteredData.length} entries
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                    className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                
                                {/* Page Numbers */}
                                {getPaginationNumbers().map((page, index) => (
                                    <button
                                        key={index}
                                        onClick={() => typeof page === 'number' && setCurrentPage(page)}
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
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                    className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route 
                        path="/dashboard" 
                        element={
                            <ProtectedRoute>
                                <CataloguePage />
                            </ProtectedRoute>
                        } 
                    />
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
};

export default App;