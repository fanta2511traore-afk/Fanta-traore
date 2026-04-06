import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useBooking } from '../context/BookingContext';

export default function MyBookings() {
  const { bookings, currentBooking } = useBooking();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Mes réservations</CardTitle>
          </CardHeader>
          <CardContent>
            {bookings.length === 0 ? (
              <div className="space-y-4 text-center">
                <p className="text-muted-foreground">Vous n’avez pas encore de réservation confirmée.</p>
                <Button onClick={() => window.location.reload()}>Recharger</Button>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((booking) => (
                  <div key={booking.id} className="rounded-lg border p-4">
                    <p className="font-semibold">{booking.room.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.guests} personne{s(booking.guests)} – {booking.totalPrice}€
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        {currentBooking && (
          <Card>
            <CardHeader>
              <CardTitle>Réservation en cours</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{currentBooking.room.name}</p>
              <p className="text-sm text-muted-foreground">Séjour du {currentBooking.checkInDate.toLocaleDateString()} au {currentBooking.checkOutDate.toLocaleDateString()}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function s(count: number) {
  return count > 1 ? 's' : '';
}
