import React, { useState } from 'react';

const BookingForm: React.FC = () => {
  // Définition du State pour les données
  const [formData, setFormData] = useState({
    hotelName: '',
    checkIn: ''
  });

  // Définition du State pour le message de succès/erreur
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.hotelName && formData.checkIn) {
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  return (
    <div>
      <h3>Réserver votre chambre</h3>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Nom de l'hôtel"
          value={formData.hotelName}
          onChange={(e) => setFormData({...formData, hotelName: e.target.value})}
        />
        <input 
          type="date" 
          value={formData.checkIn}
          onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
        />
        <button type="submit">Confirmer la réservation</button>
      </form>

      {status === 'success' && <p style={{color: 'green'}}>Réservation réussie !</p>}
      {status === 'error' && <p style={{color: 'red'}}> Veuillez remplir les champs.</p>}
    </div>
  );
};

export default BookingForm;