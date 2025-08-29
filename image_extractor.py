#!/usr/bin/env python3
"""
Simple Image Extractor
Downloads all images from a given website URL
"""

import os
import requests
import urllib.parse
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
import time
import hashlib

def create_download_folder(url):
    """Create a folder based on the website domain"""
    domain = urlparse(url).netloc
    folder_name = f"images_{domain.replace('.', '_')}"
    
    if not os.path.exists(folder_name):
        os.makedirs(folder_name)
    
    return folder_name

def get_image_urls(url):
    """Extract all image URLs from the webpage"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        # Find all img tags
        img_tags = soup.find_all('img')
        
        image_urls = []
        for img in img_tags:
            # Get src attribute
            src = img.get('src')
            if src:
                # Convert relative URLs to absolute URLs
                absolute_url = urljoin(url, src)
                image_urls.append(absolute_url)
            
            # Also check data-src for lazy-loaded images
            data_src = img.get('data-src')
            if data_src:
                absolute_url = urljoin(url, data_src)
                image_urls.append(absolute_url)
        
        # Remove duplicates
        image_urls = list(set(image_urls))
        
        return image_urls
    
    except Exception as e:
        print(f"Error fetching webpage: {e}")
        return []

def download_image(image_url, folder_path, index, downloaded_hashes, image_name_prefix):
    """Download a single image with duplicate detection"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        
        # Get file extension from URL or content type
        parsed_url = urlparse(image_url)
        file_extension = os.path.splitext(parsed_url.path)[1]
        
        if not file_extension:
            # Make a HEAD request to get content type without downloading the full image
            try:
                head_response = requests.head(image_url, headers=headers, timeout=5)
                content_type = head_response.headers.get('content-type', '')
            except:
                content_type = ''
            
            if 'jpeg' in content_type or 'jpg' in content_type:
                file_extension = '.jpg'
            elif 'png' in content_type:
                file_extension = '.png'
            elif 'gif' in content_type:
                file_extension = '.gif'
            elif 'webp' in content_type:
                file_extension = '.webp'
            else:
                file_extension = '.jpg'  # default
        
        # Create filename with custom prefix
        filename = f"{image_name_prefix}_{index:03d}{file_extension}"
        file_path = os.path.join(folder_path, filename)
        
        # Check if file already exists
        if os.path.exists(file_path):
            print(f"Skipped: {filename} (already exists)")
            return True
        
        response = requests.get(image_url, headers=headers, timeout=10)
        response.raise_for_status()
        
        # Check for duplicate content using hash
        image_content = response.content
        image_hash = hashlib.md5(image_content).hexdigest()
        
        if image_hash in downloaded_hashes:
            print(f"Skipped: {filename} (duplicate content)")
            return True
        
        # Write image to file
        with open(file_path, 'wb') as f:
            f.write(image_content)
        
        # Add hash to downloaded set
        downloaded_hashes.add(image_hash)
        
        print(f"Downloaded: {filename} ({len(image_content)} bytes)")
        return True
    
    except Exception as e:
        print(f"Error downloading {image_url}: {e}")
        return False

def extract_images(url):
    """Main function to extract all images from a website"""
    print(f"Extracting images from: {url}")
    print("-" * 50)
    
    # Get custom image name from user
    image_name = input("Enter the name for the images (e.g., 'bike', 'product'): ").strip()
    if not image_name:
        image_name = "image"  # default name
    
    # Remove any invalid filename characters
    image_name = "".join(c for c in image_name if c.isalnum() or c in (' ', '-', '_')).rstrip()
    image_name = image_name.replace(' ', '_')  # replace spaces with underscores
    
    print(f"Images will be named: {image_name}_001, {image_name}_002, etc.")
    
    # Create download folder
    folder_path = create_download_folder(url)
    print(f"Download folder: {folder_path}")
    
    # Get all image URLs
    image_urls = get_image_urls(url)
    
    if not image_urls:
        print("No images found on the webpage.")
        return
    
    print(f"Found {len(image_urls)} images")
    print("-" * 50)
    
    # Set to track downloaded image hashes
    downloaded_hashes = set()
    
    # Load existing file hashes to avoid re-downloading
    for filename in os.listdir(folder_path):
        if filename.lower().endswith(('.jpg', '.jpeg', '.png', '.gif', '.webp')):
            file_path = os.path.join(folder_path, filename)
            try:
                with open(file_path, 'rb') as f:
                    file_hash = hashlib.md5(f.read()).hexdigest()
                    downloaded_hashes.add(file_hash)
            except Exception:
                pass
    
    # Download each image
    downloaded_count = 0
    skipped_count = 0
    for index, image_url in enumerate(image_urls, 1):
        print(f"Processing {index}/{len(image_urls)}: {image_url}")
        
        result = download_image(image_url, folder_path, index, downloaded_hashes, image_name)
        if result:
            if "Skipped" in str(result) or os.path.exists(os.path.join(folder_path, f"{image_name}_{index:03d}")):
                skipped_count += 1
            else:
                downloaded_count += 1
        
        # Small delay to be respectful to the server
        time.sleep(0.5)
    
    print("-" * 50)
    print(f"Successfully downloaded {downloaded_count} new images")
    print(f"Skipped {skipped_count} duplicate/existing images")
    print(f"Total processed: {len(image_urls)} images")
    print(f"Images saved in: {os.path.abspath(folder_path)}")

if __name__ == "__main__":
    # Get URL from user input
    website_url = input("Enter the website URL: ").strip()
    
    # Basic URL validation
    if not website_url.startswith(('http://', 'https://')):
        website_url = 'https://' + website_url
    
    try:
        extract_images(website_url)
    except KeyboardInterrupt:
        print("\nDownload interrupted by user.")
    except Exception as e:
        print(f"An error occurred: {e}")