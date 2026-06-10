import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

# Update App.jsx
app_path = os.path.join(base_dir, "App.jsx")
with open(app_path, "r", encoding="utf-8") as f:
    app_code = f.read()

app_code = app_code.replace(
    "import FarmerHome from './pages/farmer/FarmerHome';",
    "import FarmerHome from './pages/farmer/FarmerHome';\nimport ListCrop from './pages/farmer/ListCrop';"
)

app_code = app_code.replace(
    '<Route path="/" element={<FarmerHome />} />',
    '<Route path="/" element={<FarmerHome />} />\n            <Route path="/list-crop" element={<ListCrop />} />'
)

with open(app_path, "w", encoding="utf-8") as f:
    f.write(app_code)

# Update FarmerHome.jsx
fh_path = os.path.join(base_dir, "pages/farmer/FarmerHome.jsx")
with open(fh_path, "r", encoding="utf-8") as f:
    fh_code = f.read()

# Make the button navigate
fh_code = fh_code.replace("import React from 'react';", "import React from 'react';\nimport { useNavigate } from 'react-router-dom';")
fh_code = fh_code.replace("export default function FarmerHome() {", "export default function FarmerHome() {\n  const navigate = useNavigate();")
fh_code = fh_code.replace(
    "<button className=\"fixed bottom-6 left-6 right-6 bg-green-primary",
    "<button onClick={() => navigate('/farmer/list-crop')} className=\"fixed bottom-6 left-6 right-6 bg-green-primary"
)

with open(fh_path, "w", encoding="utf-8") as f:
    f.write(fh_code)

print("Updated routing for ListCrop")
