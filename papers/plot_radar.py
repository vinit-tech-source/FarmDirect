import matplotlib.pyplot as plt
import numpy as np
from math import pi

# 8 Simple, easy-to-understand categories for the radar chart
categories = [
    'No Middlemen', 
    'Fair Price\nCalculation', 
    'AI Crop\nChecking', 
    'Live Rot\nTracking', 
    'Safe Route\nMatching', 
    'Secure Digital\nPayments',
    'Easy to Use\nMobile App',
    'Shared Transport\nCosts'
]
N = len(categories)

# Data values (Scale 0 to 10)
traditional_scores = [2, 3, 1, 1, 2, 4, 3, 1]
agriconnect_scores = [10, 9, 9, 10, 9, 10, 9, 10]

# Repeat the first value to close the circular graph
traditional_scores += traditional_scores[:1]
agriconnect_scores += agriconnect_scores[:1]

# What will be the angle of each axis in the plot? (we divide the plot / number of variable)
angles = [n / float(N) * 2 * pi for n in range(N)]
angles += angles[:1]

# Initialize the spider plot
fig = plt.figure(figsize=(9, 9))
ax = plt.subplot(111, polar=True)

# Set the starting angle to be top-center
ax.set_theta_offset(pi / 2)
ax.set_theta_direction(-1)

# Draw one axe per variable + add labels
plt.xticks(angles[:-1], categories, color='black', size=11, fontweight='bold')

# Adjust label padding to prevent overlap with the graph
ax.tick_params(axis='x', pad=25)

# Draw ylabels
ax.set_rlabel_position(0)
plt.yticks([2, 4, 6, 8, 10], ["2", "4", "6", "8", "10"], color="grey", size=9)
plt.ylim(0, 10)

# Plot Traditional Systems
ax.plot(angles, traditional_scores, linewidth=2, linestyle='solid', label='Old APMC & Fragmented Systems', color='#e74c3c')
ax.fill(angles, traditional_scores, '#e74c3c', alpha=0.1)

# Plot AgriConnect
ax.plot(angles, agriconnect_scores, linewidth=2, linestyle='solid', label='AgriConnect (Unified Platform)', color='#2ecc71')
ax.fill(angles, agriconnect_scores, '#2ecc71', alpha=0.25)

# Add Legend below the circle, with plenty of space
plt.legend(loc='upper center', bbox_to_anchor=(0.5, -0.15), fontsize=11, ncol=1)

# Add title pushed way up
plt.title("Research Gap Analysis: Why We Built AgriConnect", size=16, fontweight='bold', y=1.2)

# Adjust the subplot so the top and bottom elements don't get cut off
plt.subplots_adjust(top=0.8, bottom=0.2)

# Save the plot
plt.savefig('fig2_research_gap.png', dpi=300, bbox_inches='tight')
print("Successfully generated the perfect 8-Point Radar Chart!")
