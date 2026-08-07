import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

plt.close('all')

# Set academic/professional style
plt.style.use('seaborn-v0_8-whitegrid')
plt.rcParams['font.family'] = 'sans-serif'
plt.rcParams['font.sans-serif'] = ['Arial', 'Helvetica', 'DejaVu Sans']

fig, ax = plt.subplots(figsize=(10, 6))
fig.patch.set_facecolor('white')
ax.set_facecolor('white')

# Create a subtle coordinate grid
ax.grid(True, linestyle=':', color='#e0e0e0', zorder=0)

# Coordinates
farm = (0, 0)
local_limit = 150
regional_limit = 500

# Draw concentric distance zones (Safe Zones)
# Short Life (150km)
circle_short = patches.Circle(farm, local_limit, edgecolor='#2ca02c', facecolor='#eaf2ea', lw=1.5, linestyle='--', zorder=1)
# Medium Life (500km)
circle_medium = patches.Circle(farm, regional_limit, edgecolor='#1f77b4', facecolor='none', lw=1.2, linestyle=':', zorder=1)

ax.add_patch(circle_medium)
ax.add_patch(circle_short)

# Add radii labels along the axis
ax.text(local_limit, -40, ' $D_{max} = 150$ km\n(Short Life)', color='#2ca02c', ha='center', va='top', fontsize=10, fontweight='bold')
ax.text(regional_limit, -40, ' $D_{max} = 500$ km\n(Medium Life)', color='#1f77b4', ha='center', va='top', fontsize=10, fontweight='bold')

# Wholesaler locations (D = distance)
w1 = (120, 60)   # Distance ~ 134km (Accepted)
w2 = (-380, 250) # Distance ~ 455km (Rejected for Tomato, but we are simulating Tomato)
w3 = (300, -400) # Distance ~ 500km (Rejected)
w4 = (600, 200)  # Distance ~ 632km (Rejected)

# Plot nodes
ax.plot(farm[0], farm[1], marker='s', color='#2c3e50', markersize=10, zorder=3)
ax.text(farm[0], farm[1] + 30, 'Source Farm\n(Origin)', color='#2c3e50', ha='center', va='bottom', fontsize=11, fontweight='bold', bbox=dict(facecolor='white', alpha=0.8, edgecolor='none'))

# Plot routes and wholesalers
# W1: Accepted
ax.plot([farm[0], w1[0]], [farm[1], w1[1]], color='#2ca02c', lw=2, zorder=2)
ax.plot(w1[0], w1[1], marker='o', color='#2ca02c', markersize=8, zorder=3)
ax.text(w1[0] + 15, w1[1], 'Wholesaler A (134 km)\nRoute: ACCEPTED', color='#2ca02c', va='center', fontsize=10, fontweight='bold')

# W3: Rejected (Exceeds 150km)
ax.plot([farm[0], w3[0]], [farm[1], w3[1]], color='#d62728', lw=2, linestyle='--', zorder=2)
ax.plot(w3[0], w3[1], marker='X', color='#d62728', markersize=8, zorder=3)
ax.text(w3[0] + 15, w3[1], 'Wholesaler B (500 km)\nRoute: REJECTED', color='#d62728', va='center', fontsize=10, fontweight='bold')

# W4: Rejected (Exceeds 150km)
ax.plot([farm[0], w4[0]], [farm[1], w4[1]], color='#d62728', lw=2, linestyle='--', zorder=2)
ax.plot(w4[0], w4[1], marker='X', color='#d62728', markersize=8, zorder=3)
ax.text(w4[0] - 15, w4[1] + 15, 'Wholesaler C (632 km)\nRoute: REJECTED', color='#d62728', ha='right', va='bottom', fontsize=10, fontweight='bold')

# Info box
info_text = (
    "Evaluation Parameters\n"
    "---------------------\n"
    "Commodity: Tomato\n"
    "Shelf Life ($S_L$): 1 (Short)\n"
    "Constraint: $D < D_{max}(1)$"
)
props = dict(boxstyle='round,pad=0.5', facecolor='#f8f9fa', alpha=1.0, edgecolor='#adb5bd', lw=1.5)
ax.text(-650, 400, info_text, fontsize=10, verticalalignment='top', bbox=props, family='monospace')

# Set limits and remove axes spines for cleaner look
ax.set_xlim(-700, 700)
ax.set_ylim(-500, 500)
ax.set_xticks([])
ax.set_yticks([])
for spine in ax.spines.values():
    spine.set_color('#bdc3c7')
    spine.set_linewidth(1.5)

plt.tight_layout()
plt.savefig('fig6_routing_map.png', dpi=300, bbox_inches='tight')
print("Successfully generated PRO fig6_routing_map.png")
