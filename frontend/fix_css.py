import os

css_path = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src\index.css"
with open(css_path, "r", encoding="utf-8") as f:
    css = f.read()

# Remove the existing font import
font_import = '@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Noto+Sans:wght@400;500;600&display=swap");'
css = css.replace(font_import, '')

# Add it to the very top
css = font_import + "\n" + css

with open(css_path, "w", encoding="utf-8") as f:
    f.write(css)

print("Fixed CSS imports")
