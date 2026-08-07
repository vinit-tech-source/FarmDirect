import matplotlib.pyplot as plt

# Data
labels = ['Traditional Mandi Route', 'AgriConnect Route']
profits = [11500, 17000]
colors = ['#e74c3c', '#2ecc71'] # Red for old, Green for new

# Create the bar chart
plt.figure(figsize=(8, 6))
bars = plt.bar(labels, profits, color=colors, width=0.5)

# Add title and labels
plt.title('Net Profit Comparison (1,000 kg Tomatoes)', fontsize=14, fontweight='bold', pad=15)
plt.ylabel('Net Profit (₹)', fontsize=12)
plt.ylim(0, 20000)

# Add data labels on top of the bars
for bar in bars:
    yval = bar.get_height()
    plt.text(bar.get_x() + bar.get_width()/2, yval + 300, f'₹{yval:,}', ha='center', va='bottom', fontweight='bold', fontsize=12)

# Add a subtle grid
plt.grid(axis='y', linestyle='--', alpha=0.7)

# Save the figure
plt.tight_layout()
plt.savefig('fig9_profit_simulation.png', dpi=300)
print("Successfully regenerated the profit simulation chart!")
