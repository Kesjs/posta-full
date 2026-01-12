const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, '../public/images/logo-posta.png');
const outputDir = path.join(__dirname, '../public/favicon');

// Assurez-vous que le dossier de sortie existe
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Tailles de favicon à générer
const sizes = [16, 32, 48, 64, 96, 128, 192, 256, 384, 512];

// Générer les favicons
async function generateFavicons() {
  try {
    for (const size of sizes) {
      const outputFile = path.join(outputDir, `favicon-${size}x${size}.png`);
      
      await sharp(inputFile)
        .resize(size, size)
        .toFile(outputFile);
      
      console.log(`Generated: ${outputFile}`);
    }

    // Copier le favicon.ico (16x16) à la racine pour la compatibilité
    await sharp(inputFile)
      .resize(32, 32)
      .toFile(path.join(__dirname, '../public/favicon.ico'));
    
    console.log('Generated: favicon.ico');
    
    // Créer le fichier site.webmanifest
    const manifest = {
      name: 'Posta',
      short_name: 'Posta',
      description: 'Gestion des réseaux sociaux simplifiée',
      start_url: '/',
      display: 'standalone',
      background_color: '#0a0a0a',
      theme_color: '#16a34a',
      icons: [
        {
          src: '/favicon/android-chrome-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: '/favicon/android-chrome-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
      ],
    };

    fs.writeFileSync(
      path.join(__dirname, '../public/site.webmanifest'),
      JSON.stringify(manifest, null, 2)
    );
    
    console.log('Updated: site.webmanifest');
    
  } catch (error) {
    console.error('Error generating favicons:', error);
    process.exit(1);
  }
}

generateFavicons();
