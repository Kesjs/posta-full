from PIL import Image, ImageEnhance
import numpy as np

def process_logo(input_path, output_path):
    # Ouvrir l'image
    img = Image.open(input_path)
    
    # Convertir en RGBA pour gérer la transparence
    img = img.convert("RGBA")
    
    # Convertir en tableau numpy pour un traitement plus rapide
    data = np.array(img)
    
    # Récupérer les canaux de couleur
    red, green, blue, alpha = data.T
    
    # Créer un masque pour le fond blanc (à supprimer)
    # On considère comme blanc les pixels où R, G et B sont tous > 240
    white_areas = (red > 240) & (green > 240) & (blue > 240)
    
    # Créer un masque pour les zones rouges (à changer en vert)
    # On cherche les pixels où le rouge est dominant (R > 100, G et B < R/2)
    red_areas = (red > 100) & (green < red/2) & (blue < red/2)
    
    # Créer un nouveau tableau de données avec transparence
    new_data = data.copy()
    
    # Rendre le fond transparent
    new_data[..., :][white_areas.T] = (255, 255, 255, 0)
    
    # Changer la couleur rouge en vert
    new_red = data[..., 0][red_areas]
    new_green = data[..., 1][red_areas] + 150  # Augmenter le vert
    new_blue = data[..., 2][red_areas] - 100   # Réduire le bleu
    
    # S'assurer que les valeurs restent dans la plage 0-255
    new_green = np.clip(new_green, 0, 255)
    new_blue = np.clip(new_blue, 0, 255)
    
    # Appliquer les nouvelles couleurs
    new_data[..., 0][red_areas] = new_red
    new_data[..., 1][red_areas] = new_green
    new_data[..., 2][red_areas] = new_blue
    
    # Créer une nouvelle image avec les données modifiées
    result = Image.fromarray(new_data)
    
    # Sauvegarder le résultat
    result.save(output_path, "PNG")

if __name__ == "__main__":
    input_path = "frontend/public/images/logo-original.jpg"
    output_path = "frontend/public/images/logo.png"
    process_logo(input_path, output_path)
    print(f"Logo traité et enregistré sous {output_path}")
