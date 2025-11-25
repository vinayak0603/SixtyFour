export const getDisplayValues = (item, selectedDataset) => {
    if (selectedDataset === 'india') {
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

export const getRangeForItem = (item) => {
    if (item.title.includes("NREGA")) return "Apr 2011 – Mar 2024";
    if (item.title.includes("Micro ATMs")) return "April 2011 – Mar 2024";
    return "Jan 2011 – Apr 2024";
};

export const getCoverageBadges = (index) => {
    if (index === 0) return [
        { label: 'S', color: 'bg-pink-100 text-pink-700' }, 
        { label: 'R', color: 'bg-orange-100 text-orange-700' }
    ];
    if (index === 1) return [
        { label: 'N', color: 'bg-blue-100 text-blue-700' }
    ];
    if (index === 3) return [
        { label: 'D', color: 'bg-red-100 text-red-700' }
    ];
    return [];
};