"use client";

import { useState } from "react";
import { format, addDays, startOfToday } from "date-fns";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { toast } from "react-hot-toast"; // I'll assume I have some toast or just use alert

export function BookingClient({ service }: { service: any }) {
    const { addToCart } = useCart();
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const dates = Array.from({ length: 14 }, (_, i) => addDays(startOfToday(), i));
    const times = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];

    const handleBooking = () => {
        if (!selectedDate || !selectedTime) {
            alert("Please select a date and time");
            return;
        }

        addToCart({
            id: `${service.id}-${format(selectedDate, "yyyyMMdd")}-${selectedTime}`,
            title: service.title,
            price: Number(service.basePrice),
            quantity: 1,
            image: "",
            type: "service",
            vendorId: service.vendorId,
            vendorName: service.vendor.name,
            bookingDetails: {
                date: format(selectedDate, "yyyy-MM-dd"),
                time: selectedTime,
            }
        });
        alert("Service added to cart!");
    };

    return (
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-primary/5 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-3xl font-black text-primary">{Number(service.basePrice).toFixed(3)} KWD</p>
                </div>
            </div>

            <div className="space-y-4">
                <label className="font-bold text-lg">Select Date</label>
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                    {dates.map((date) => (
                        <button
                            key={date.toISOString()}
                            onClick={() => setSelectedDate(date)}
                            className={`flex flex-col items-center justify-center min-w-[70px] h-20 rounded-2xl border-2 transition-all ${selectedDate && format(selectedDate, "P") === format(date, "P")
                                    ? "border-primary bg-primary text-white shadow-lg"
                                    : "border-muted hover:border-primary/50"
                                }`}
                        >
                            <span className="text-xs uppercase opacity-70">{format(date, "EEE")}</span>
                            <span className="text-xl font-bold">{format(date, "d")}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                <label className="font-bold text-lg">Available Times</label>
                <div className="grid grid-cols-3 gap-3">
                    {times.map((time) => (
                        <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`py-3 rounded-xl border-2 font-bold transition-all ${selectedTime === time
                                    ? "border-primary bg-primary text-white"
                                    : "border-muted hover:border-primary/50"
                                }`}
                        >
                            {time}
                        </button>
                    ))}
                </div>
            </div>

            <Button onClick={handleBooking} className="w-full py-6 rounded-2xl text-lg font-bold">
                Add to Cart
            </Button>

            <p className="text-xs text-center text-muted-foreground italic">
                Free cancellation up to 24 hours before the service.
            </p>
        </div>
    );
}
