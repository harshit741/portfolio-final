import os
import re

files = {
    'hero.html': 'HeroSection.jsx',
    'projects.html': 'ProjectsSection.jsx',
    'career.html': 'CareerSection.jsx',
    'skills.html': 'SkillsSection.jsx',
    'contact.html': 'ContactSection.jsx'
}

def style_replace(match):
    style_str = match.group(1)
    if "font-variation-settings" in style_str:
        val = style_str.split(":")[1].strip().strip(";")
        return f"style={{{{ fontVariationSettings: \"{val}\" }}}}"
    return match.group(0) # naive fallback

def html_to_jsx(html):
    match = re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL | re.IGNORECASE)
    content = match.group(1) if match else html

    content = content.replace('class="', 'className="')
    content = content.replace('for="', 'htmlFor="')
    
    # Fix self-closing tags
    content = re.sub(r'<(img|input|br|hr)([^>]*?)(?<!/)>', r'<\1\2/>', content)
    
    # Fix SVGs and Attributes
    content = content.replace('viewbox="', 'viewBox="')
    content = content.replace('stroke-width="', 'strokeWidth="')
    content = content.replace('stroke-linecap="', 'strokeLinecap="')
    content = content.replace('stroke-linejoin="', 'strokeLinejoin="')
    content = content.replace('xmlns:xlink="', 'xmlnsXlink="')
    content = content.replace('xlink:href="', 'xlinkHref="')
    content = content.replace('fill-rule="', 'fillRule="')
    content = content.replace('clip-rule="', 'clipRule="')
    content = content.replace('clip-path="', 'clipPath="')
    content = content.replace('textpath', 'textPath')

    content = re.sub(r'style="([^"]*?)"', style_replace, content)
    
    # Fix HTML comments to JSX comments
    content = re.sub(r'<!--(.*?)-->', r'{/*\1*/}', content, flags=re.DOTALL)
    
    # Full-width layout: remove max-w-7xl constraints
    content = content.replace('max-w-7xl mx-auto', 'w-full')
    content = content.replace('max-w-2xl', 'max-w-full')
    
    # Escape bare curly braces in code-display divs
    # Match lines with bare { or } that are text content (not JSX expressions)
    def escape_braces_in_text(m):
        inner = m.group(1)
        # Only target content between > and < that has bare braces
        def fix_text(tm):
            t = tm.group(1)
            t = t.replace('{', '{"{"}').replace('}', '{"}"}')
            return '>' + t + '<'
        inner = re.sub(r'>([^<]*[{}][^<]*)<', fix_text, inner)
        return inner
    
    return content

for html_file, jsx_file in files.items():
    if not os.path.exists(html_file): continue
    with open(html_file, 'r', encoding='utf-8') as f:
        html = f.read()
    
    jsx_content = html_to_jsx(html)
    component_name = jsx_file.replace('.jsx', '')
    
    template = f"""import React from 'react';

const {component_name} = () => {{
  return (
    <>
      {jsx_content}
    </>
  );
}};

export default {component_name};
"""
    with open(f"src/components/{jsx_file}", 'w', encoding='utf-8') as f:
        f.write(template)
    print(f"Converted {html_file} -> {jsx_file}")
