fetch("http://localhost:5000/api/hotels")
  .then(res => res.json())
  .then(data => {
    data.forEach(hotel => {
      document.body.innerHTML += `
        <div class="hotel-card">
          <h2>${hotel.name}</h2>
          <p>${hotel.location}</p>
          <p>₹${hotel.price} / night</p>
        </div>
      `;
    });
  });
