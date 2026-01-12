const Jimp = require('jimp');
const path = require('path');
const fs = require('fs');

async function processLogo() {
  try {
    // Chemins des fichiers
    const inputPath = path.join('frontend', 'public', 'images', 'logo-original.jpg');
    const outputDir = path.join('frontend', 'public', 'images');
    const outputPath = path.join(outputDir, 'logo.png');
    
    // Créer le dossier de sortie s'il n'existe pas
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Charger l'image
    const image = await Jimp.read(inputPath);
    
    // Convertir en RGBA pour la transparence
    image.rgba(true);
    
    // Obtenir les pixels de l'image
    const width = image.getWidth();
    const height = image.getHeight();
    
    // Parcourir chaque pixel
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        // Obtenir la couleur du pixel (Jimp stocke en format RGBA)
        const color = Jimp.intToRGBA(image.getPixelColor(x, y));
        
        // Détecter le fond blanc (R, G, B > 240)
        if (color.r > 240 && color.g > 240 && color.b > 240) {
          // Rendre le pixel transparent
          image.setPixelColor(Jimp.rgbaToInt(0, 0, 0, 0), x, y);
        }
        // Détecter les pixels rouges (R > G + B)
        else if (color.r > color.g + color.b) {
          // Changer en vert
          image.setPixelColor(Jimp.rgbaToInt(0, 200, 0, color.a), x, y);
        }
      }
    }
    
    // Sauvegarder l'image traitée
    await image.writeAsync(outputPath);
    console.log(`Logo traité avec succès et enregistré sous ${outputPath}`);
    return true;
    
  } catch (error) {
    console.error('Erreur lors du traitement du logo:', error);
    return false;
  }
}

// Exécuter la fonction
processLogo();
