// Global variables
let map;
let referenceMarker = null;
let competitorMarkers = [];
let polylines = [];
let distanceOverlays = [];

// Initialize the map when the page loads
document.addEventListener("DOMContentLoaded", function() {
    // Initialize the map with OpenStreetMap tiles
    map = L.map('map').setView([-15.7801, -47.9292], 10); // Center on Brasília, Brazil
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Event listeners for buttons
    document.getElementById("set-reference-btn").addEventListener("click", setReferenceAddress);
    document.getElementById("add-competitor-btn").addEventListener("click", addCompetitorAddress);
    document.getElementById("clear-all-btn").addEventListener("click", clearAll);
    
    // Allow Enter key to submit addresses
    document.getElementById("reference-address").addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            setReferenceAddress();
        }
    });
    
    document.getElementById("competitor-address").addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            addCompetitorAddress();
        }
    });
    
    // Add event listeners for export/import buttons
    document.getElementById("export-btn").addEventListener("click", exportData);
    document.getElementById("import-file").addEventListener("change", importData);
    
    // Initialize the results header
    updateResultsHeader();
});

// Function to geocode an address using Nominatim API
function geocodeAddress(address, callback) {
    // Encode the address for the URL
    const encodedAddress = encodeURIComponent(address);
    
    // Nominatim API request
    fetch(`https://nominatim.openstreetmap.org/search?q=${encodedAddress}&format=json&limit=1`)
        .then(response => response.json())
        .then(data => {
            if (data && data.length > 0) {
                const location = {
                    lat: parseFloat(data[0].lat),
                    lng: parseFloat(data[0].lon)
                };
                callback(location, null);
            } else {
                callback(null, "Address not found");
            }
        })
        .catch(error => {
            console.error("Geocoding error:", error);
            callback(null, error.message);
        });
}

// Function to set the reference address
function setReferenceAddress() {
    const addressInput = document.getElementById("reference-address");
    const address = addressInput.value.trim();
    
    if (!address) {
        alert("Please enter a reference address");
        return;
    }
    
    geocodeAddress(address, (location, error) => {
        if (error) {
            alert(`Error geocoding reference address: ${error}`);
            return;
        }
        
        // Remove existing reference marker if present
        if (referenceMarker) {
            map.removeLayer(referenceMarker);
        }
        
        // Create new reference marker (blue)
        referenceMarker = L.marker([location.lat, location.lng], {
            title: address  // Use the address as the title for hover
        }).addTo(map);
        
        // Use a blue icon for the reference marker
        referenceMarker.setIcon(L.divIcon({
            className: 'custom-icon',
            html: '<div style="background-color: #0000FF; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center;"><div style="background-color: white; width: 8px; height: 8px; border-radius: 50%;"></div></div>',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        }));
        
        // Adjust map to show the reference location
        map.setView([location.lat, location.lng], 15);
        
        // Clear any existing polylines and distance overlays
        clearPolylines();
        
        // Recalculate distances for all competitor markers
        recalculateDistances();
        
        // Update the results panel header
        updateResultsHeader();
        
        console.log("Reference address set:", address);
    });
}

// Function to add a competitor address
function addCompetitorAddress() {
    const addressInput = document.getElementById("competitor-address");
    const labelInput = document.getElementById("competitor-label");
    const address = addressInput.value.trim();
    const label = labelInput.value.trim() || address; // Use the address as label if no label provided
    
    if (!address) {
        alert("Please enter a competitor address");
        return;
    }
    
    geocodeAddress(address, (location, error) => {
        if (error) {
            alert(`Error geocoding competitor address: ${error}`);
            return;
        }
        
        // Create new competitor marker (red)
        const competitorMarker = L.marker([location.lat, location.lng], {
            title: label  // Use the label as the title for hover
        }).addTo(map);
        
        // Use a red icon for the competitor marker
        competitorMarker.setIcon(L.divIcon({
            className: 'custom-icon',
            html: '<div style="background-color: #FF0000; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center;"><div style="background-color: white; width: 8px; height: 8px; border-radius: 50%;"></div></div>',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        }));
        
        // Store the marker with its address and label
        competitorMarkers.push({
            marker: competitorMarker,
            address: address,
            label: label,
            location: location
        });
        
        // Draw a line from reference to this competitor
        if (referenceMarker) {
            drawLine(referenceMarker.getLatLng(), competitorMarker.getLatLng());
            
            // Calculate and display distance
            const distance = calculateDistance(referenceMarker.getLatLng(), competitorMarker.getLatLng());
            addDistanceOverlay(referenceMarker.getLatLng(), competitorMarker.getLatLng(), distance);
            updateResultsPanel(label, distance);
        }
        
        // Clear the input fields
        addressInput.value = "";
        labelInput.value = "";
        
        console.log("Competitor address added:", address, "with label:", label);
    });
}

// Function to draw a line between two points
function drawLine(startPos, endPos) {
    const polyline = L.polyline([startPos, endPos], {
        color: '#3498db',
        weight: 3,
        opacity: 0.7
    }).addTo(map);
    
    polylines.push(polyline);
}

// Function to calculate distance between two points
function calculateDistance(pos1, pos2) {
    // Leaflet's distanceTo method returns distance in meters
    const distanceInMeters = pos1.distanceTo(pos2);
    const distanceInKm = (distanceInMeters / 1000).toFixed(2);
    return distanceInKm;
}

// Function to add a distance overlay
function addDistanceOverlay(pos1, pos2, distance) {
    // Calculate midpoint for the label
    const midLat = (pos1.lat + pos2.lat) / 2;
    const midLng = (pos1.lng + pos2.lng) / 2;
    const midPoint = L.latLng(midLat, midLng);
    
    // Create a label for the distance
    const distanceLabel = L.marker(midPoint, {
        icon: L.divIcon({
            className: 'distance-label',
            html: `<div style="background-color: rgba(52, 152, 219, 0.8); color: white; border-radius: 4px; padding: 4px 8px; font-size: 12px; white-space: nowrap;">${distance} km</div>`,
            iconSize: null,
            iconAnchor: [-10, -5]
        }),
        interactive: false
    }).addTo(map);
    
    distanceOverlays.push(distanceLabel);
}

// Function to update the results panel
function updateResultsPanel(label, distance) {
    const container = document.getElementById("results-container");
    
    // Create a new distance item
    const distanceItem = document.createElement("div");
    distanceItem.className = "distance-item";
    
    const labelSpan = document.createElement("span");
    labelSpan.textContent = label;
    
    const distanceSpan = document.createElement("span");
    distanceSpan.className = "distance-value";
    distanceSpan.textContent = `${distance} km`;
    
    distanceItem.appendChild(labelSpan);
    distanceItem.appendChild(distanceSpan);
    
    // If this is the first item, clear the placeholder
    if (container.firstChild && container.firstChild.textContent === "No distances calculated yet") {
        container.innerHTML = "";
    }
    
    container.appendChild(distanceItem);
}

// Function to recalculate distances for all competitors
function recalculateDistances() {
    if (!referenceMarker) return;
    
    // Clear existing polylines and distance overlays
    clearPolylines();
    
    // Recalculate for each competitor
    competitorMarkers.forEach(competitor => {
        drawLine(referenceMarker.getLatLng(), L.latLng(competitor.location));
        
        const distance = calculateDistance(referenceMarker.getLatLng(), L.latLng(competitor.location));
        addDistanceOverlay(referenceMarker.getLatLng(), L.latLng(competitor.location), distance);
    });
    
    // Update the results panel
    updateResultsPanelAll();
}

// Function to update all results in the panel
function updateResultsPanelAll() {
    const container = document.getElementById("results-container");
    container.innerHTML = ""; // Clear existing results
    
    if (competitorMarkers.length === 0) {
        container.innerHTML = "<p>No distances calculated yet</p>";
        return;
    }
    
    competitorMarkers.forEach(competitor => {
        if (referenceMarker) {
            const distance = calculateDistance(referenceMarker.getLatLng(), L.latLng(competitor.location));
            updateResultsPanel(competitor.label, distance);
        }
    });
}

// Function to clear all polylines and distance overlays
function clearPolylines() {
    // Remove all polylines
    polylines.forEach(polyline => {
        map.removeLayer(polyline);
    });
    polylines = [];
    
    // Remove all distance overlays
    distanceOverlays.forEach(overlay => {
        map.removeLayer(overlay);
    });
    distanceOverlays = [];
    
    // Clear results panel
    document.getElementById("results-container").innerHTML = "<p>No distances calculated yet</p>";
    
    // Update the results header
    updateResultsHeader();
}

// Function to clear all markers, polylines and results
function clearAll() {
    // Remove reference marker
    if (referenceMarker) {
        map.removeLayer(referenceMarker);
        referenceMarker = null;
    }
    
    // Remove all competitor markers
    competitorMarkers.forEach(competitor => {
        map.removeLayer(competitor.marker);
    });
    competitorMarkers = [];
    
    // Clear polylines and distance overlays
    clearPolylines();
    
    // Reset input fields
    document.getElementById("reference-address").value = "";
    document.getElementById("competitor-address").value = "";
    document.getElementById("competitor-label").value = "";
    
    // Update the results panel header
    updateResultsHeader();
    
    console.log("All markers and data cleared");
}

// Function to export data as JSON
function exportData() {
    const data = {
        referenceAddress: document.getElementById("reference-address").value,
        competitors: competitorMarkers.map(competitor => ({
            address: competitor.address,
            label: competitor.label,
            location: competitor.location
        }))
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'hospital_competitors_map_data.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Function to import data from JSON
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            // Clear existing data
            clearAll();
            
            // Set reference address if available
            if (data.referenceAddress) {
                document.getElementById("reference-address").value = data.referenceAddress;
                
                // Geocode and set the reference marker
                geocodeAddress(data.referenceAddress, (location, error) => {
                    if (error) {
                        console.error("Error geocoding reference address from imported data:", error);
                        // Still process competitors even if reference fails
                        processCompetitors(data.competitors || []);
                        // Update the results header even if reference failed
                        updateResultsHeader();
                        return;
                    }
                    
                    // Create new reference marker (blue)
                    referenceMarker = L.marker([location.lat, location.lng], {
                        title: data.referenceAddress
                    }).addTo(map);
                    
                    // Use a blue icon for the reference marker
                    referenceMarker.setIcon(L.divIcon({
                        className: 'custom-icon',
                        html: '<div style="background-color: #0000FF; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center;"><div style="background-color: white; width: 8px; height: 8px; border-radius: 50%;"></div></div>',
                        iconSize: [24, 24],
                        iconAnchor: [12, 12]
                    }));
                    
                    // Adjust map to show the reference location
                    map.setView([location.lat, location.lng], 15);
                    
                    // Process competitors after reference is set
                    processCompetitors(data.competitors || []);
                    
                    // Update the results header
                    updateResultsHeader();
                    
                    // Fit bounds to show all markers if there are competitors
                    if (competitorMarkers.length > 0) {
                        const group = new L.featureGroup([
                            referenceMarker,
                            ...competitorMarkers.map(c => c.marker)
                        ]);
                        map.fitBounds(group.getBounds().pad(0.1)); // Add 10% padding
                    } else {
                        // If no competitors, just center on the reference marker
                        map.setView([location.lat, location.lng], 15);
                    }
                });
            } else {
                // If no reference address, just process competitors
                processCompetitors(data.competitors || []);
            }
            
            // Helper function to process competitors after reference is set
            function processCompetitors(comps) {
                if (comps && Array.isArray(comps)) {
                    // Clear the results container before adding new entries
                    const container = document.getElementById("results-container");
                    container.innerHTML = "";
                    
                    comps.forEach(competitorData => {
                        // Create marker directly from imported data (no need to geocode again)
                        const competitorMarker = L.marker([competitorData.location.lat, competitorData.location.lng], {
                            title: competitorData.label
                        }).addTo(map);
                        
                        // Use a red icon for the competitor marker
                        competitorMarker.setIcon(L.divIcon({
                            className: 'custom-icon',
                            html: '<div style="background-color: #FF0000; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center;"><div style="background-color: white; width: 8px; height: 8px; border-radius: 50%;"></div></div>',
                            iconSize: [24, 24],
                            iconAnchor: [12, 12]
                        }));
                        
                        // Store the marker with its address and label
                        competitorMarkers.push({
                            marker: competitorMarker,
                            address: competitorData.address,
                            label: competitorData.label,
                            location: competitorData.location
                        });
                        
                        // Draw a line from reference to this competitor if reference exists
                        if (referenceMarker) {
                            drawLine(referenceMarker.getLatLng(), competitorMarker.getLatLng());
                            
                            // Calculate and display distance
                            const distance = calculateDistance(referenceMarker.getLatLng(), competitorMarker.getLatLng());
                            addDistanceOverlay(referenceMarker.getLatLng(), competitorMarker.getLatLng(), distance);
                            updateResultsPanel(competitorData.label, distance);
                        }
                    });
                    
                    // Update the results header after importing all competitors
                    updateResultsHeader();
                    
                    // If no competitors were added, show the default message
                    if (comps.length === 0 && container.innerHTML === "") {
                        container.innerHTML = "<p>No distances calculated yet</p>";
                    }
                } else {
                    // If no competitors, show the default message
                    const container = document.getElementById("results-container");
                    container.innerHTML = "<p>No distances calculated yet</p>";
                }
            }
        } catch (error) {
            alert("Error parsing imported JSON file: " + error.message);
        }
        
        // Clear the file input
        event.target.value = '';
    };
    reader.readAsText(file);
}

// Function to update the results panel header with reference address
function updateResultsHeader() {
    const referenceAddress = document.getElementById("reference-address").value;
    const header = document.querySelector('.results-section h3');
    
    if (referenceAddress) {
        header.innerHTML = `Distance Results from: <span title="${referenceAddress}">${referenceAddress.substring(0, 30)}${referenceAddress.length > 30 ? '...' : ''}</span>`;
    } else {
        header.innerHTML = 'Distance Results';
    }
}