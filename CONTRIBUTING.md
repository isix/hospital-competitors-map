# Contributing to Hospital Competitor Mapping Tool

Thank you for your interest in contributing to the Hospital Competitor Mapping Tool! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Development Setup](#development-setup)
3. [Project Structure](#project-structure)
4. [Making Changes](#making-changes)
5. [Code Style](#code-style)
6. [Submitting Changes](#submitting-changes)
7. [Testing](#testing)
8. [Deployment](#deployment)

## Getting Started

The Hospital Competitor Mapping Tool is a web application that allows users to visualize the distance between a reference address and multiple competitor addresses on a map using OpenStreetMap.

### Features
- Set a reference address with a blue marker
- Add multiple competitor addresses with red markers
- Visual lines connecting the reference to each competitor
- Distance calculation and display between reference and each competitor
- Responsive layout that works on different screen sizes
- Uses free OpenStreetMap data with no API key required

### Technologies Used
- Leaflet.js for interactive maps
- OpenStreetMap for map tiles and data
- Nominatim API for geocoding addresses
- Pure JavaScript (no external frameworks)

## Development Setup

1. Fork the repository on GitHub
2. Clone your forked repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/hospital-competitors-map.git
   cd hospital-competitors-map
   ```
3. Install a local web server for development:
   - Python: `python3 -m http.server 8000`
   - Node.js: `npx serve .`
   - PHP: `php -S localhost:8000`

4. Start the development server and open your browser to `http://localhost:8000`

## Project Structure

```
hospital-competitors-map/
├── index.html          # Main HTML structure
├── styles.css          # Styling for the application
├── script.js           # Core JavaScript functionality
├── README.md           # Project documentation
├── CONTRIBUTING.md     # This file
└── PROMPT.md           # Original project requirements
```

## Making Changes

### Bug Fixes
1. Create an issue describing the bug if one doesn't exist
2. Fork the repository and create a new branch for your fix
3. Make the necessary changes
4. Test your changes thoroughly
5. Submit a pull request

### New Features
1. Create an issue proposing the new feature
2. Discuss the feature with maintainers
3. Fork the repository and create a new branch for your feature
4. Implement the feature
5. Add any necessary documentation
6. Test your changes thoroughly
7. Submit a pull request

## Code Style

### JavaScript
- Use consistent indentation (2 spaces)
- Use descriptive variable and function names
- Comment complex logic appropriately
- Follow ES6+ standards where possible
- Maintain consistency with existing code style

### CSS
- Use consistent indentation (2 spaces)
- Use descriptive class names
- Organize styles logically
- Use responsive design principles

### HTML
- Use semantic HTML elements where appropriate
- Maintain consistent indentation
- Use meaningful alt attributes for images
- Follow accessibility best practices

## Submitting Changes

1. Ensure your code follows the style guidelines
2. Test your changes thoroughly
3. Update documentation if necessary
4. Commit your changes with a descriptive commit message:
   ```bash
   git add .
   git commit -m "Fix: Resolve issue with distance calculation"
   ```
5. Push your changes to your fork:
   ```bash
   git push origin feature-name
   ```
6. Create a pull request to the main repository
7. Describe your changes in the pull request

## Testing

Before submitting changes, please ensure:

1. The application loads correctly in your local development environment
2. All functionality works as expected:
   - Setting a reference address
   - Adding competitor addresses
   - Displaying markers on the map
   - Drawing lines between reference and competitors
   - Calculating and displaying distances
   - Updating the results panel
   - Clearing all markers and data
3. The application is responsive and works on different screen sizes
4. Error handling works appropriately (invalid addresses, etc.)

## Deployment

The application is designed to work with GitHub Pages:

1. Changes pushed to the `main` branch will automatically deploy to GitHub Pages
2. Ensure all paths in the code are relative to allow proper functioning on GitHub Pages
3. Test the deployed application to ensure all functionality works as expected

## Need Help?

If you have questions about contributing:
1. Check the existing issues
2. Create a new issue for questions or discussions
3. Contact the project maintainer

## Code of Conduct

Please note that this project is released with a [Contributor Code of Conduct](CODE_OF_CONDUCT.md). By participating in this project you agree to abide by its terms.

---

Thank you for contributing to the Hospital Competitor Mapping Tool!