import os
import re

files = [f for f in os.listdir('.') if f.endswith(('.ts', '.mjs'))]

for filename in files:
    with open(filename, 'r') as f:
        content = f.read()
    
    # Fix import lines with double quotes followed by junk quotes
    # Matches: "something"';  "something""; etc.
    new_content = re.sub(r'import\s+.*?from\s+"([^"]+)"[\'"]+;?', r'import { ... } from "\1";', content)
    # Wait, the above replaces the whole line. Too risky.
    
    # Better: just replace the ending quotes/semicolon part on import lines
    lines = content.splitlines()
    modified = False
    for i, line in enumerate(lines):
        if 'import' in line and (line.endswith(("\"';", "\"'", "'\"", "''", "\"\"", "'\";"))) :
             # Find the last occurrence of the module name and wrap it correctly
             m = re.search(r'(from\s+["\'])(.*?)(["\'][\'"]*;?$)', line)
             if m:
                 quote_start = m.group(1)[-1] # get the quote used
                 module = m.group(2)
                 lines[i] = re.sub(r'from\s+["\'].*?["\'][\'"]*;?$', f'from "{module}";', line)
                 modified = True
    
    if modified:
        print(f"Fixing {filename}")
        with open(filename, 'w') as f:
            f.write('\n'.join(lines) + '\n')
