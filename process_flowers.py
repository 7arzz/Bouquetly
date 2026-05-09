import os
from PIL import Image
from rembg import remove

def process_flower_assets():
    # Configuration
    input_folder = "src/assets/flower"
    output_folder = "src/assets/ClearFlower"
    
    # Supported formats
    valid_extensions = ('.jpg', '.jpeg', '.png')

    # 1. Create output folder if it doesn't exist
    if not os.path.exists(output_folder):
        os.makedirs(output_folder)
        print(f"Created output folder: {output_folder}")

    # 2. Check if input folder exists
    if not os.path.exists(input_folder):
        print(f"Error: Input folder '{input_folder}' not found.")
        print("Please create a folder named 'flower' and put your images inside.")
        return

    # 3. Process each image in the input folder
    files = os.listdir(input_folder)
    print(f"Starting batch process for Bouquetly assets ({len(files)} files found)...")
    
    for filename in files:
        if filename.lower().endswith(valid_extensions):
            try:
                # Path setup
                input_path = os.path.join(input_folder, filename)
                # Save as .png regardless of input type to support transparency
                output_filename = os.path.splitext(filename)[0] + ".png"
                output_path = os.path.join(output_folder, output_filename)

                # Open the image
                input_image = Image.open(input_path)

                # Remove background
                output_image = remove(input_image)

                # Save the result
                output_image.save(output_path)
                
                print(f"Processed: {filename}")

            except Exception as e:
                print(f"Failed to process {filename}: {str(e)}")

    print("\n--- Batch processing complete! ---")
    print(f"All cleaned assets are ready in the '{output_folder}' folder.")

if __name__ == "__main__":
    process_flower_assets()
