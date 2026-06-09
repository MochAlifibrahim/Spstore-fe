import api from './api';
import { saveAs } from 'file-saver';

export const exportToExcel = async (type) => {
    try {
        const response = await api.get(`/api/export/${type}/excel`, {
            responseType: 'blob'
        });
        
        const blob = new Blob([response.data], { 
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
        });
        saveAs(blob, `${type}_${new Date().toISOString().slice(0,19)}.xlsx`);
    } catch (error) {
        console.error('Export error:', error);
        alert('Export failed');
    }
};

export const exportToPDF = async (type) => {
    try {
        const response = await api.get(`/api/export/${type}/pdf`, {
            responseType: 'blob'
        });
        
        const blob = new Blob([response.data], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Export error:', error);
        alert('Export failed');
    }
};