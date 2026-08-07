import matplotlib.pyplot as plt
import numpy as np

# Time axis (0 to 120 hours)
t = np.linspace(0, 120, 500)
F0 = 100  # Initial quality grade

# Arrhenius-based k values for different temperatures
# k increases exponentially with temperature
k_25 = 0.015  # 25 degree C (cool)
k_35 = 0.030  # 35 degree C (warm)
k_45 = 0.060  # 45 degree C (hot Indian truck)

F_25 = F0 * np.exp(-k_25 * t)
F_35 = F0 * np.exp(-k_35 * t)
F_45 = F0 * np.exp(-k_45 * t)

# Minimum acceptable quality threshold
F_min = 20

fig, ax = plt.subplots(figsize=(8, 5))

# Plot the three decay curves
ax.plot(t, F_25, color='#2ecc71', linewidth=2.5, label='25°C (Optimal Storage)')
ax.plot(t, F_35, color='#f39c12', linewidth=2.5, label='35°C (Warm Transit)')
ax.plot(t, F_45, color='#e74c3c', linewidth=2.5, label='45°C (Hot Indian Truck)')

# Shaded danger zone below F_min
ax.axhline(y=F_min, color='#c0392b', linestyle='--', linewidth=1.5, label=f'Min. Quality Threshold (F_min = {F_min})')
ax.fill_between(t, 0, F_min, alpha=0.12, color='red', label='Spoilage Zone')

# Mark t_max for 45 degrees (when F(t) hits F_min)
t_max_45 = -np.log(F_min / F0) / k_45
ax.axvline(x=t_max_45, color='#e74c3c', linestyle=':', linewidth=1.5)
ax.annotate(f't_max = {t_max_45:.0f}h\n(45°C route\nREJECTED)', 
            xy=(t_max_45, F_min), xytext=(t_max_45 + 5, 35),
            fontsize=9, color='#c0392b',
            arrowprops=dict(arrowstyle='->', color='#c0392b'))

# Mark t_max for 25 degrees
t_max_25 = -np.log(F_min / F0) / k_25
ax.annotate(f't_max = {t_max_25:.0f}h\n(25°C route\nACCEPTED)', 
            xy=(t_max_25, F_min), xytext=(t_max_25 - 30, 40),
            fontsize=9, color='#27ae60',
            arrowprops=dict(arrowstyle='->', color='#27ae60'))

# Labels and formatting
ax.set_xlabel('Transit Time (hours)', fontsize=12, fontweight='bold')
ax.set_ylabel('Crop Quality Grade F(t)', fontsize=12, fontweight='bold')
ax.set_title('Biological Kinetics Spoilage Engine:\nArrhenius-Based Quality Decay at Different Temperatures',
             fontsize=13, fontweight='bold', pad=10)
ax.set_xlim(0, 120)
ax.set_ylim(0, 105)
ax.legend(loc='upper right', fontsize=9)
ax.grid(True, linestyle='--', alpha=0.4)

plt.tight_layout()
plt.savefig('fig5_kinetics_curve.png', dpi=300, bbox_inches='tight')
print("Successfully generated Fig 5 - Kinetics Decay Curve!")
