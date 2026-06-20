import os
import re

for root, _, files in os.walk('frontend/src'):
    for file in files:
        if file.endswith('.module.css'):
            path = os.path.join(root, file)
            with open(path, 'r') as f:
                content = f.read()
            
            # Use regex to find the .subtitle class and replace margin-bottom
            def repl(match):
                block = match.group(0)
                # replace var(--space-6) or whatever with var(--space-2)
                block = re.sub(r'margin-bottom:\s*var\(--space-\d+\);', 'margin-bottom: var(--space-2);', block)
                return block
                
            new_content = re.sub(r'\.subtitle\s*\{[^}]*\}', repl, content)
            
            if new_content != content:
                with open(path, 'w') as f:
                    f.write(new_content)
                print(f"Updated gap in {path}")
