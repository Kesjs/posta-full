from PIL import Image, ImageEnhance, ImageOps
import numpy as np
import os

def process_logo():
    try:
        # Chemins des fichiers
        input_path = os.path.join('frontend', 'public', 'images', 'logo-original.jpg')
        output_path = os.path.join('frontend', 'public', 'images', 'logo.png')
        
        # Créer le dossier de sortie s'il n'existe pas
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        
        # Charger l'image
        img = Image.open(input_path)
        
        # Convertir en RGBA pour gérer la transparence
        img = img.convert("RGBA")
        
        # Convertir en tableau numpy pour un traitement plus rapide
        data = np.array(img)
        
        # Créer une copie des données pour la modification
        new_data = data.copy()
        
        # Définir les couleurs
        red, green, blue, alpha = data.T
        
        # Masque pour le fond blanc (R, G, B > 240)
        white_threshold = 240
        white_areas = (red > white_threshold) & (green > white_threshold) & (blue > white_threshold)
        
        # Masque pour les zones rouges (R > G + B)
        red_areas = (red > green + 50) & (red > blue + 50)
        
        # Rendre le fond transparent
        new_data[..., :][white_areas.T] = (255, 255, 255, 0)
        
        # Changer le rouge en vert
        new_data[..., 0][red_areas] = 0  # R = 0
        new_data[..., 1][red_areas] = 200  # G = 200
        new_data[..., 2][red_areas] = 0  # B = 0
        
        # Créer et sauvegarder la nouvelle image
        result = Image.fromarray(new_data)
        result.save(output_path, "PNG")
        
        print(f"Logo traité avec succès et enregistré sous {output_path}")
        return True
        
    except Exception as e:
        print(f"Erreur lors du traitement du logo: {str(e)}")
        return False

if __name__ == "__main__":
    process_logo()
