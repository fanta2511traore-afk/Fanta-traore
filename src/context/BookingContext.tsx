import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Room } from '../data/mockRooms';

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface BookingItem {
  id: string;
  room: Room;
  checkInDate: Date;
  checkOutDate: Date;
  guests: number;
  status: 'pending' | 'confirmed';
  createdAt: Date;
  customerInfo: CustomerInfo | null;
  totalPrice: number;
}

interface BookingContextValue {
  bookings: BookingItem[];
  currentBooking: BookingItem | null;
  startBooking: (room: Room, checkInDate: Date, checkOutDate: Date, guests: number) => void;
  completeBooking: (customerInfo: CustomerInfo) => void;
  clearCurrentBooking: () => void;
  calculateNights: (checkInDate: Date, checkOutDate: Date) => number;
  cancelBooking: (id: string) => void;
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

function parseBookings(value: string | null): BookingItem[] {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value) as Array<Record<string, unknown>>;
    return parsed.map((booking) => ({
      id: String(booking.id),
      room: booking.room as Room,
      checkInDate: new Date(String(booking.checkInDate)),
      checkOutDate: new Date(String(booking.checkOutDate)),
      guests: Number(booking.guests),
      status: booking.status === 'confirmed' ? 'confirmed' : 'pending',
      createdAt: new Date(String(booking.createdAt)),
      customerInfo: (booking.customerInfo as CustomerInfo) ?? null,
      totalPrice: Number(booking.totalPrice),
    }));
  } catch {
    return [];
  }
}

export const BookingProvider = ({ children }: { children: React.ReactNode }) => {
  const [bookings, setBookings] = useState<BookingItem[]>(() => parseBookings(localStorage.getItem('mes_reservations')));
  const [currentBooking, setCurrentBooking] = useState<BookingItem | null>(null);

  useEffect(() => {
    localStorage.setItem('mes_reservations', JSON.stringify(bookings));
  }, [bookings]);

  const calculateNights = (checkInDate: Date, checkOutDate: Date) => {
    const diff = checkOutDate.getTime() - checkInDate.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const startBooking = (room: Room, checkInDate: Date, checkOutDate: Date, guests: number) => {
    const nights = calculateNights(checkInDate, checkOutDate);
    const booking: BookingItem = {
      id: `${room.id}-${Date.now()}`,
      room,
      checkInDate,
      checkOutDate,
      guests,
      status: 'pending',
      createdAt: new Date(),
      customerInfo: null,
      totalPrice: nights * room.price,
    };

    setCurrentBooking(booking);
  };

  const completeBooking = (customerInfo: CustomerInfo) => {
    if (!currentBooking) {
      return;
    }

    const confirmedBooking: BookingItem = {
      ...currentBooking,
      status: 'confirmed',
      customerInfo,
      createdAt: new Date(),
    };

    setBookings((prev) => [confirmedBooking, ...prev]);
    setCurrentBooking(confirmedBooking);
  };

  const clearCurrentBooking = () => {
    setCurrentBooking(null);
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((booking) => booking.id !== id));
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        currentBooking,
        startBooking,
        completeBooking,
        clearCurrentBooking,
        calculateNights,
        cancelBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};