import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

# Update ListCrop.jsx
listcrop_path = os.path.join(base_dir, "pages/farmer/ListCrop.jsx")
with open(listcrop_path, "r", encoding="utf-8") as f:
    code = f.read()

code = code.replace(
    "import { calcFreshness, getConditionLabel, suggestPrice } from '../../utils/freshness';",
    "import { calcFreshness, getConditionLabel, suggestPrice } from '../../utils/freshness';\nimport axios from 'axios';"
)

code = code.replace(
"""  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Crop listed successfully!');
    navigate('/farmer');
  };""",
"""  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/crops?farmer_id=${user.id}`, {
        name: formData.name,
        variety: formData.variety,
        category: formData.category,
        quantity_kg: parseFloat(formData.quantity),
        harvest_datetime: new Date(formData.harvestDatetime).toISOString(),
        farmer_asking_price: parseFloat(formData.farmerAskingPrice),
        min_acceptable_price: parseFloat(formData.minAcceptablePrice)
      });
      alert('Crop listed successfully!');
      navigate('/farmer');
    } catch (err) {
      alert("Failed to list crop");
      console.error(err);
    }
  };"""
)

with open(listcrop_path, "w", encoding="utf-8") as f:
    f.write(code)

# Update WholesalerMarketplace.jsx
market_path = os.path.join(base_dir, "pages/wholesaler/WholesalerMarketplace.jsx")
with open(market_path, "r", encoding="utf-8") as f:
    code2 = f.read()

code2 = code2.replace(
    "import { CROPS } from '../../data/mockData';",
    "import axios from 'axios';"
)
code2 = code2.replace(
    "import { getConditionLabel } from '../../utils/freshness';",
    "import { getConditionLabel } from '../../utils/freshness';\nimport { useEffect } from 'react';"
)

code2 = code2.replace(
"""export default function WholesalerMarketplace() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Category A', 'Category B', 'Category C'];

  const filteredCrops = activeTab === 'All' 
    ? CROPS 
    : CROPS.filter(c => `Category ${c.category}` === activeTab);""",
"""export default function WholesalerMarketplace() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/crops').then(res => {
      setCrops(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const tabs = ['All', 'Category A', 'Category B', 'Category C'];

  const filteredCrops = activeTab === 'All' 
    ? crops 
    : crops.filter(c => `Category ${c.category}` === activeTab);"""
)

# Add a loading state below the filter strip
code2 = code2.replace(
    '<div className="p-4">\n        <h2 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">Available Crops</h2>',
    '<div className="p-4">\n        <h2 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">Available Crops</h2>\n        {loading && <p className="text-center text-gray-500 my-8">Loading fresh crops...</p>}'
)

# Fix the mock data access in the JSX
code2 = code2.replace('crop.photos[0]', 'crop.photos ? crop.photos[0] : "https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=400"')
code2 = code2.replace('crop.city', 'crop.city || "Nashik"')
code2 = code2.replace('crop.state', 'crop.state || "Maharashtra"')

with open(market_path, "w", encoding="utf-8") as f:
    f.write(code2)

print("ListCrop and Marketplace connected to API")
