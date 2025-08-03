
var map = L.map('map').setView([45.433, 9.158], 15);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Esempio: punto scuola
var scuola = L.marker([45.433, 9.158]).addTo(map);
scuola.bindPopup("<b>Scuola G. Ferraris</b><br>Via Barona 70, Milano").openPopup();
