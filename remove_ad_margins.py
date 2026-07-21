import os
import re

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # The ad wrappers usually look like:
    # <div className="w-full flex justify-center my-8">
    #   <div id="ad-in-content...
    
    # We want to remove my-8, my-12, mb-12, mb-8, mt-8, etc. from the div immediately preceding an ad-in-content div
    
    # A simple regex to find the wrapper and remove margin classes
    # We can match `<div className="w-full flex justify-center [margin-classes]">`
    # and replace with `<div className="w-full flex justify-center">`
    
    content = re.sub(r'className="w-full flex justify-center m[ybxt]-\d+"', r'className="w-full flex justify-center"', content)
    content = re.sub(r'className="w-full flex justify-center m[ybxt]-\d+ m[ybxt]-\d+"', r'className="w-full flex justify-center"', content)

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated margins in {filepath}")

for root, dirs, files in os.walk('src/app'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
