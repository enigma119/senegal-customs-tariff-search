import json
import csv
import os
import sys

def json_to_csv(json_file_path):
    # Get the filename without extension to use for CSV
    base_name = os.path.splitext(json_file_path)[0]
    csv_file_path = f"{base_name}.csv"
    
    try:
        # Read JSON file
        with open(json_file_path, 'r', encoding='utf-8') as json_file:
            data = json.load(json_file)
            
        # Handle empty data
        if not data:
            print(f"Warning: {json_file_path} is empty")
            return
            
        # If data is not a list, convert it to a list
        if not isinstance(data, list):
            data = [data]
            
        # Get headers from the first item
        headers = list(data[0].keys())
        
        # Write to CSV
        with open(csv_file_path, 'w', newline='', encoding='utf-8') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=headers)
            writer.writeheader()
            writer.writerows(data)
            
        print(f"Successfully converted {json_file_path} to {csv_file_path}")
            
    except json.JSONDecodeError:
        print(f"Error: {json_file_path} is not a valid JSON file")
    except Exception as e:
        print(f"Error processing {json_file_path}: {str(e)}")

def main():
    # Get current directory
    current_dir = os.getcwd()
    
    # Find all JSON files in current directory
    json_files = [f for f in os.listdir(current_dir) if f.endswith('.json')]
    
    if not json_files:
        print("No JSON files found in the current directory")
        return
        
    print(f"Found {len(json_files)} JSON files")
    
    # Process each JSON file
    for json_file in json_files:
        json_to_csv(json_file)

if __name__ == "__main__":
    main()
