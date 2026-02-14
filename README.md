# Hospital Competitor Mapping Tool

This web application allows you to visualize the distance between a reference address and multiple competitor addresses on a map using OpenStreetMap.

## Features

- Set a reference address with a blue marker
- Add multiple competitor addresses with red markers
- Visual lines connecting the reference to each competitor
- Distance calculation and display between reference and each competitor
- Responsive layout that works on different screen sizes
- Uses free OpenStreetMap data with no API key required

## Setup Instructions

1. **Run the Application**:
   - Serve the files using a local web server
   - Recommended options:
     - Python: `python -m http.server 8000` (Python 3) or `python -m SimpleHTTPServer 8000` (Python 2)
     - Node.js: `npx serve .`
     - PHP: `php -S localhost:8000`
     - Or use any web server of your choice

## How to Use

1. Enter a reference address in the "Reference Address" field and click "Set Reference"
2. Add competitor addresses one by one in the "Competitor Addresses" field and click "Add Competitor"
3. The map will display:
   - A blue marker for the reference location
   - Red markers for each competitor location
   - Blue lines connecting the reference to each competitor
   - Distance labels displayed near each line
4. The "Distance Results" panel shows the calculated distances
5. Use "Clear All" to reset the map and start over

## Files Included

- `index.html` - Main HTML structure
- `styles.css` - Styling for the application
- `script.js` - Core JavaScript functionality
- `README.md` - This file

## Technologies Used

- Leaflet.js for interactive maps
- OpenStreetMap for map tiles and data
- Nominatim API for geocoding addresses
- Pure JavaScript (no external frameworks)

## Troubleshooting

- If the map doesn't load, ensure you're serving the files via HTTP(S) rather than opening the HTML file directly in the browser
- Check browser console for any error messages
- Note that Nominatim has usage limits - if you're making many requests, consider using a commercial geocoding service
- If addresses aren't found, try using more specific addresses (including city, state, country)

## Project Information

```
    Author: Isaias V. Prestes
    Repository: https://github.com/isix/hospital-competitors-map.git (https://github.com/isix/hospital-competitors-map.git)
```