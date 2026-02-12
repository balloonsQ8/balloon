'use client';

import { useState, useEffect } from 'react';
import { format, addMinutes } from 'date-fns';
import { BalloonDetail, InflationOption } from '@prisma/client';

interface BalloonOptionsProps {
    balloonDetail: BalloonDetail & { inflationOptions: InflationOption[] };
    onSelectionChange: (selection: {
        inflationOptionId?: string;
        deliveryDate?: Date;
        isValid: boolean;
    }) => void;
}

export default function BalloonOptions({ balloonDetail, onSelectionChange }: BalloonOptionsProps) {
    const [selectedOptionId, setSelectedOptionId] = useState<string | undefined>();
    const [deliveryDate, setDeliveryDate] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    const selectedOption = balloonDetail.inflationOptions.find(opt => opt.id === selectedOptionId);
    const isHelium = selectedOption?.isHelium;

    // Set default option if available (e.g. flat)
    useEffect(() => {
        if (!selectedOptionId && balloonDetail.inflationOptions.length > 0) {
            // Prefer non-helium (flat) as default
            const defaultOption = balloonDetail.inflationOptions.find(opt => !opt.isHelium) || balloonDetail.inflationOptions[0];
            setSelectedOptionId(defaultOption.id);
        }
    }, [balloonDetail, selectedOptionId]);

    useEffect(() => {
        let isValid = false;
        setError(null);

        if (!selectedOptionId) {
            isValid = false;
        } else if (isHelium) {
            if (!deliveryDate) {
                isValid = false;
                // Don't show error immediately on load, only if interaction logic is refined
            } else {
                // Validate lead time
                const selectedDate = new Date(deliveryDate);
                const now = new Date();
                const minDate = addMinutes(now, balloonDetail.inflationLeadTime);

                if (selectedDate < minDate) {
                    setError(`For helium balloons, please select a time at least ${balloonDetail.inflationLeadTime} minutes from now.`);
                    isValid = false;
                } else {
                    isValid = true;
                }
            }
        } else {
            // Flat balloons don't require a specific delivery date in this context (or use general delivery)
            isValid = true;
            setDeliveryDate(''); // Clear date if switching to flat
        }

        onSelectionChange({
            inflationOptionId: selectedOptionId,
            deliveryDate: deliveryDate ? new Date(deliveryDate) : undefined,
            isValid
        });
    }, [selectedOptionId, deliveryDate, isHelium, balloonDetail.inflationLeadTime, onSelectionChange]);

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDeliveryDate(e.target.value);
    };

    return (
        <div className="space-y-4 p-4 border rounded-lg bg-white shadow-sm">
            <h3 className="font-semibold text-lg">Balloon Options</h3>

            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Inflation Type</label>
                <div className="flex flex-wrap gap-2">
                    {balloonDetail.inflationOptions.map((option) => (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => setSelectedOptionId(option.id)}
                            className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors
                ${selectedOptionId === option.id
                                    ? 'bg-blue-600 text-white border-blue-600'
                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                }`}
                        >
                            {option.name} (+{option.price.toFixed(3)} KWD)
                        </button>
                    ))}
                </div>
            </div>

            {isHelium && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="block text-sm font-medium text-gray-700">
                        Delivery Date & Time (Required for Helium)
                    </label>
                    <input
                        type="datetime-local"
                        value={deliveryDate}
                        onChange={handleDateChange}
                        min={new Date().toISOString().slice(0, 16)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {error && <p className="text-sm text-red-600 font-medium">{error}</p>}
                    <p className="text-xs text-gray-500">
                        Preparation time: {balloonDetail.inflationLeadTime} minutes
                    </p>
                </div>
            )}
        </div>
    );
}
