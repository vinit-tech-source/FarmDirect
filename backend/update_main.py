# -*- coding: utf-8 -*-
import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\backend"

main_path = os.path.join(base_dir, "main.py")
with open(main_path, "r", encoding="utf-8") as f:
    code = f.read()

import_lines = "from database import engine, get_db\nimport models\nfrom sqlalchemy.orm import Session\n\nmodels.Base.metadata.create_all(bind=engine)\n"
code = code.replace("import schemas", "import schemas\n" + import_lines)

with open(main_path, "w", encoding="utf-8") as f:
    f.write(code)

print("Updated main.py with DB initialization")
