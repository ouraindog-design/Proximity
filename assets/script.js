
var map = L.map('map').setView([45.433, 9.158], 16);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Punto scuola
L.marker([45.433, 9.158]).addTo(map)
  .bindPopup("Scuola G. Ferraris<br>Via Barona 70, Milano")
  .openPopup();

// Isocrone (esempio)
fetch('data/isocrone.geojson')
  .then(res => res.json())
  .then(data => L.geoJSON(data, {style: {color: 'blue', weight: 1, fillOpacity: 0.1}}).addTo(map));

// Griglia popolazione
fetch('data/griglia_0_10.geojson')
  .then(res => res.json())
  .then(data => L.geoJSON(data, {
    style: f => ({fillColor: '#ffa500', color: '#fff', weight: 0.5, fillOpacity: 0.4}),
    onEachFeature: (f, layer) => {
      const bimbi = f.properties.bambini || 0;
      layer.bindPopup("Bambini 0-10 anni: " + bimbi);
    }
  }).addTo(map));
