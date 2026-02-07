// Initialize map
const map = L.map('map').setView([23.5, 121], 7); // Center of Taiwan

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Marker Cluster
const markers = L.markerClusterGroup();
let allStations = [];

// Load data
fetch('stations.json')
    .then(response => response.json())
    .then(data => {
        allStations = data;
        renderStations(allStations);
        renderList(allStations);
    })
    .catch(error => {
        console.error('Error loading data:', error);
        document.getElementById('stationList').innerHTML = '<div class="error">載入資料失敗，請重新整理頁面。</div>';
    });

// Render markers on map
function renderStations(stations) {
    markers.clearLayers();
    
    stations.forEach(station => {
        if (!station.lat || !station.lon) return;

        const type = station.Description.includes('散裝') ? 'bulk' : 'pack';
        const color = type === 'bulk' ? 'blue' : 'orange';
        
        // Custom marker icon (using FontAwesome via DivIcon if needed, but keeping simple for now)
        // Let's use standard markers but maybe distinct colors if possible, 
        // Leaflet default markers are blue. For now let's use default.
        
        const marker = L.marker([station.lat, station.lon], {
            title: station.Name
        });

        const popupContent = `
            <b>${station.Name}</b><br>
            <i class="fa-solid fa-location-dot"></i> ${station.Address}<br>
            <i class="fa-solid fa-phone"></i> ${station.Phone}<br>
            <span class="type-badge ${type}">${station.Description}</span><br>
            <a href="https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lon}" target="_blank">
                <i class="fa-solid fa-diamond-turn-right"></i> 導航
            </a>
        `;

        marker.bindPopup(popupContent);
        markers.addLayer(marker);
    });

    map.addLayer(markers);
    
    // Fit bounds if we have stations
    if (stations.length > 0) {
        // Calculate bounds
        const group = new L.featureGroup(markers.getLayers());
        if (group.getLayers().length > 0) {
            map.fitBounds(group.getBounds());
        }
    }
}

// Render list in sidebar
function renderList(stations) {
    const listContainer = document.getElementById('stationList');
    listContainer.innerHTML = '';
    
    if (stations.length === 0) {
        listContainer.innerHTML = '<div class="no-results">找不到符合的站點</div>';
        return;
    }

    stations.forEach(station => {
        const item = document.createElement('div');
        item.className = 'station-item';
        
        const typeClass = station.Description.includes('散裝') ? 'bulk' : 'pack';
        const typeLabel = station.Description.includes('散裝') ? '散裝煤油' : '聽裝(桶裝)';

        item.innerHTML = `
            <div class="station-name">${station.Name}</div>
            <div class="station-address">${station.Address}</div>
            <span class="station-type ${typeClass}">${typeLabel}</span>
        `;
        
        item.addEventListener('click', () => {
            // Highlight item
            document.querySelectorAll('.station-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');
            
            // Fly to marker
            if (station.lat && station.lon) {
                map.flyTo([station.lat, station.lon], 16, {
                    animate: true,
                    duration: 1.5
                });
                
                // Open popup after fly
                setTimeout(() => {
                    markers.eachLayer(layer => {
                        if (layer.getLatLng().lat === station.lat && layer.getLatLng().lng === station.lon) {
                            layer.openPopup();
                        }
                    });
                }, 1600);
            }
        });
        
        listContainer.appendChild(item);
    });
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allStations.filter(s => 
        s.Name.toLowerCase().includes(term) || 
        s.Address.toLowerCase().includes(term) ||
        s.City.toLowerCase().includes(term) ||
        s.District.toLowerCase().includes(term)
    );
    renderStations(filtered);
    renderList(filtered);
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const type = btn.dataset.type;
        let filtered = allStations;
        
        if (type === 'bulk') {
            filtered = allStations.filter(s => s.Description.includes('散裝'));
        } else if (type === 'pack') {
            filtered = allStations.filter(s => s.Description.includes('聽裝'));
        }
        
        renderStations(filtered);
        renderList(filtered);
    });
});
