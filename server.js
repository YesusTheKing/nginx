const express = require('express');
const path = require('path');
const fs = require('fs');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 3000;
const app_name = process.env.APP_NAME;
// Middleware
app.use(compression()); // Compress responses
app.use('/assets',express.static(path.join(__dirname, 'assets')));
app.use('/images',express.static(path.join(__dirname, 'images')));

// Compile SCSS to CSS on startup
function compileSass() {
    const sass = require('sass');
    const scssFilePath = path.join(__dirname, 'style', 'style.scss');
    const cssFilePath = path.join(__dirname, 'assets', 'css', 'main.css');
    
    try {
        const result = sass.compile(scssFilePath, {
            style: 'compressed'
        });
        
        // Ensure CSS directory exists
        const cssDir = path.dirname(cssFilePath);
        if (!fs.existsSync(cssDir)) {
            fs.mkdirSync(cssDir, { recursive: true });
        }
        
        fs.writeFileSync(cssFilePath, result.css);
        console.log('✅ SCSS compiled successfully to CSS');
    } catch (error) {
        console.error('❌ Error compiling SCSS:', error.message);
    }
}

// Create necessary directories
function createDirectories() {
    const dirs = [
        path.join(__dirname, 'assets', 'css'),
        path.join(__dirname, 'assets', 'js'),
        path.join(__dirname, 'images')
    ];
    
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
            console.log(`📁 Created directory: ${dir}`);
        }
    });
}

// Serve the main HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
    console.log('files are served for the app name : ', app_name);
});

// API endpoint to get categories data (example)
app.get('/api/categories', (req, res) => {
    const categories = [
        {
            id: 'games',
            name: 'Games & Entertainment',
            description: 'From game development to esports management.',
            jobs: 24700,
            rating: 4.8,
            growth: '+15%',
            color: '#ff6b6b'
        },
        {
            id: 'sports',
            name: 'Sports & Fitness',
            description: 'Athletics, coaching, sports management, and fitness training.',
            jobs: 18300,
            rating: 4.6,
            growth: '+12%',
            color: '#4ecdc4'
        },
        {
            id: 'tech',
            name: 'Technology',
            description: 'Software development, cybersecurity, data science, and IT.',
            jobs: 142500,
            rating: 4.3,
            growth: '+22%',
            color: '#4361ee'
        },
        {
            id: 'creative',
            name: 'Creative Arts',
            description: 'Design, writing, photography, music, film, and visual arts.',
            jobs: 36800,
            rating: 4.7,
            growth: '+8%',
            color: '#9d4edd'
        },
        {
            id: 'business',
            name: 'Business & Finance',
            description: 'Management, marketing, accounting, and entrepreneurship.',
            jobs: 89400,
            rating: 4.2,
            growth: '+10%',
            color: '#f8961e'
        },
        {
            id: 'education',
            name: 'Education',
            description: 'Teaching, administration, curriculum development, and training.',
            jobs: 67200,
            rating: 4.5,
            growth: '+9%',
            color: '#43e97b'
        },
        {
            id: 'health',
            name: 'Healthcare',
            description: 'Medical, nursing, therapy, research, and healthcare administration.',
            jobs: 124600,
            rating: 4.4,
            growth: '+18%',
            color: '#ff595e'
        },
        {
            id: 'hospitality',
            name: 'Hospitality',
            description: 'Hotel management, culinary arts, tourism, and event planning.',
            jobs: 45900,
            rating: 4.1,
            growth: '+11%',
            color: '#8ac926'
        }
    ];
    
    res.json(categories);
});

// API endpoint to search categories
app.get('/api/categories/search', (req, res) => {
    const query = req.query.q;
    
    // In a real app, you would search a database
    // For now, we'll return a mock response
    res.json({
        query: query,
        results: [
            { id: 'tech', name: 'Technology', match: 'exact' },
            { id: 'games', name: 'Games & Entertainment', match: 'partial' }
        ],
        count: 2
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Create placeholder images if they don't exist
function createPlaceholderImages() {
    const imagesDir = path.join(__dirname, 'images');
    
    // Create a simple SVG logo
    const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <rect width="100" height="100" fill="#4361ee" rx="20"/>
        <path d="M35,35 L65,35 L65,50 L50,65 L35,50 Z" fill="white"/>
        <circle cx="50" cy="30" r="8" fill="#f72585"/>
    </svg>`;
    
    // Create a placeholder tech workspace image
    const placeholderImage = `data:image/svg+xml;base64,${Buffer.from(`
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400">
            <rect width="800" height="400" fill="#f0f2f5"/>
            <rect x="100" y="100" width="600" height="200" rx="10" fill="white" stroke="#4361ee" stroke-width="2"/>
            <rect x="150" y="130" width="120" height="40" rx="5" fill="#4361ee" opacity="0.7"/>
            <rect x="300" y="130" width="120" height="40" rx="5" fill="#3a0ca3" opacity="0.7"/>
            <rect x="450" y="130" width="120" height="40" rx="5" fill="#4cc9f0" opacity="0.7"/>
            <rect x="150" y="200" width="500" height="60" rx="5" fill="#e9ecef"/>
            <circle cx="200" cy="230" r="15" fill="#4361ee"/>
            <circle cx="250" cy="230" r="15" fill="#3a0ca3"/>
            <circle cx="300" cy="230" r="15" fill="#4cc9f0"/>
            <text x="400" y="280" font-family="Arial" font-size="24" fill="#495057" text-anchor="middle">Technology Workspace</text>
        </svg>
    `).toString('base64')}`;
    
    // Write logo file
    fs.writeFileSync(path.join(imagesDir, 'logo.svg'), logoSvg);
    
    // For the tech workspace image, we'll use a data URI in the HTML
    console.log('📷 Created placeholder images');
}

// Initialize the application
function initializeApp() {
    console.log('🚀 Initializing Work Categories Application...');
    
    createDirectories();
    compileSass();
    createPlaceholderImages();
    
    // Start the server
    app.listen(PORT, () => {
        console.log(`✅ Server is running on http://localhost:${PORT}`);
        console.log(`📁 Static files served from: ${path.join(__dirname, 'assets')}`);
        console.log(`🎨 SCSS source at: ${path.join(__dirname, 'scss', 'style.scss')}`);
        console.log(`📄 API endpoints available:`);
        console.log(`   - GET /api/categories`);
        console.log(`   - GET /api/categories/search?q=query`);
        console.log(`   - GET /health`);
    });
}

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

// Run the initialization
initializeApp();