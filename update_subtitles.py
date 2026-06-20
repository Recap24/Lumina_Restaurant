import os
import re

css_content = """
.subtitle {
  font-family: var(--font-body);
  font-size: var(--text-base);
  text-transform: uppercase;
  letter-spacing: 0.5em;
  font-weight: var(--font-bold);
  color: var(--color-primary-500);
  margin-bottom: var(--space-6);
  width: 100%;
}
"""

for root, _, files in os.walk('frontend/src/app'):
    for file in files:
        if file.endswith('page.module.css'):
            path = os.path.join(root, file)
            with open(path, 'r') as f:
                content = f.read()
            
            # replace .subtitle { ... } with our content
            # find .subtitle { ... } considering newlines inside the braces
            new_content = re.sub(r'\.subtitle\s*\{[^}]*\}', css_content.strip(), content)
            
            if new_content != content:
                with open(path, 'w') as f:
                    f.write(new_content)
                print(f"Updated {path}")
