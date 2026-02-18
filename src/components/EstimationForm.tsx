"use client";

import React, { useState } from 'react';

export default function EstimationForm() {
    const [location, setLocation] = useState('Sleman');
    const [landArea, setLandArea] = useState<number | ''>('');
    const [buildingArea, setBuildingArea] = useState<number | ''>('');
    const [bedrooms, setBedrooms] = useState<number | ''>('');
    const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setEstimatedPrice(null);

        try {
            const response = await fetch('/api/estimate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    location,
                    landArea: Number(landArea),
                    buildingArea: Number(buildingArea),
                    bedrooms: Number(bedrooms),
                }),
            });

            const data = await response.json();

            if (data.status === 'success') {
                setEstimatedPrice(data.estimatedPrice);
            } else {
                console.error('Estimation failed:', data.error);
            }
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 max-w-lg w-full">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                Estimasi Harga Properti
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Location Dropdown */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Lokasi
                    </label>
                    <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                        <option value="Sleman">Sleman</option>
                        <option value="Kota Yogyakarta">Kota Yogyakarta</option>
                        <option value="Bantul">Bantul</option>
                    </select>
                </div>

                {/* Land Area Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Luas Tanah (m²)
                    </label>
                    <input
                        type="number"
                        value={landArea}
                        onChange={(e) => setLandArea(Number(e.target.value))}
                        min="0"
                        required
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                </div>

                {/* Building Area Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Luas Bangunan (m²)
                    </label>
                    <input
                        type="number"
                        value={buildingArea}
                        onChange={(e) => setBuildingArea(Number(e.target.value))}
                        min="0"
                        required
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                </div>

                {/* Bedrooms Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Jumlah Kamar Tidur
                    </label>
                    <input
                        type="number"
                        value={bedrooms}
                        onChange={(e) => setBedrooms(Number(e.target.value))}
                        min="0"
                        required
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-colors disabled:opacity-50"
                >
                    {isLoading ? 'Menghitung...' : 'Hitung Estimasi Harga'}
                </button>
            </form>

            {/* Result Display */}
            {estimatedPrice !== null && (
                <div className="mt-6 p-4 bg-green-50 dark:bg-green-900 rounded-md border border-green-200 dark:border-green-700 text-center">
                    <p className="text-sm text-green-700 dark:text-green-300 mb-1">
                        Estimasi Harga Properti:
                    </p>
                    <p className="text-2xl font-bold text-green-800 dark:text-green-100">
                        {new Intl.NumberFormat('id-ID', {
                            style: 'currency',
                            currency: 'IDR',
                            maximumFractionDigits: 0,
                        }).format(estimatedPrice)}
                    </p>
                </div>
            )}
        </div>
    );
}
