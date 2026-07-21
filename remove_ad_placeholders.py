import os
import re

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # Replace the background styles of the ad containers
    content = re.sub(
        r'className="bg-slate-50 dark:bg-slate-900[^"]*"',
        r'className="w-full"',
        content
    )
    
    # Remove the "Advertisement" span
    content = re.sub(
        r'<span className="opacity-50[^"]*">Advertisement</span>',
        '',
        content
    )

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src/app'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
