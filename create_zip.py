import zipfile
import os

def zip_project(source_dir, output_filename):
    with zipfile.ZipFile(output_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(source_dir):
            # Exclude directories
            dirs[:] = [d for d in dirs if d not in ['node_modules', 'dist', '__pycache__', '.git', '.vscode']]
            
            for file in files:
                if file.endswith('.zip') or file.endswith('.tar.gz') or file.endswith('.pyc'):
                    continue
                    
                file_path = os.path.join(root, file)
                # Archive name relative to source directory
                arcname = os.path.relpath(file_path, os.path.dirname(source_dir))
                zipf.write(file_path, arcname)
                
    print(f"Successfully created {output_filename}")

if __name__ == "__main__":
    # Zip 'temp_zip_extract' but name the root folder inside zip nice
    zip_project('temp_zip_extract', 'ClassroomQuiz_Project.zip')
