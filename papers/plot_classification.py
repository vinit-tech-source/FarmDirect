import matplotlib.pyplot as plt
import matplotlib.patches as mpatches

plt.close('all')

fig, ax = plt.subplots(figsize=(11, 6))
ax.set_xlim(0, 11)
ax.set_ylim(0, 6)
ax.axis('off')
fig.patch.set_facecolor('white')

# Simple grid: 4 cols x 4 rows (1 header row + 3 data, 1 header col + 3 data)
# Each cell: width=2.5, height=1.2
cw = 2.5
ch = 1.2

# Top-left corner label
ax.add_patch(mpatches.Rectangle((0.2, 4.5), 2.3, ch, color='#1a1a2e'))
ax.text(1.35, 5.1, "Crop Type\n↓  Quality\n→", ha='center', va='center',
        fontsize=11, color='white', fontweight='bold')

# --- Column Headers (Shelf Life) ---
col_data = [
    ("Tomato\n(Rots fast,\n< 7 days)", '#1565c0'),
    ("Potato\n(Lasts longer,\n7-30 days)", '#6a1b9a'),
    ("Rice\n(Lasts long,\n> 30 days)", '#00695c'),
]
for i, (label, color) in enumerate(col_data):
    x = 2.7 + i * (cw + 0.1)
    ax.add_patch(mpatches.Rectangle((x, 4.5), cw, ch, color=color))
    ax.text(x + cw/2, 5.1, label, ha='center', va='center',
            fontsize=11, color='white', fontweight='bold')

# --- Row Headers (Quality Grade) ---
row_data = [
    ("Grade A\n(Best Quality)", '#2e7d32', '#e8f5e9', '#2e7d32'),
    ("Grade B\n(OK Quality)",   '#e65100', '#fff3e0', '#e65100'),
    ("Grade C\n(Poor Quality)", '#c62828', '#ffebee', '#c62828'),
]

# Cell routing messages (simple words)
cell_messages = [
    ["Rush to city\nnow!",    "Send to big\nmarket",   "Send anywhere\nin India"],
    ["Sell nearby\ncity",     "Sell nearby\ncity",     "Can wait,\nsell regionally"],
    ["Sell in local\nmarket", "Sell in local\nmarket", "Sell in local\nmarket"],
]

row_y_starts = [3.2, 2.0, 0.8]

for r, ((rlabel, redge, rfill, rtxt), ry) in enumerate(zip(row_data, row_y_starts)):
    # Row header
    ax.add_patch(mpatches.Rectangle((0.2, ry), 2.3, ch, color=redge))
    ax.text(1.35, ry + ch/2, rlabel, ha='center', va='center',
            fontsize=11, color='white', fontweight='bold')

    # Cells
    for c in range(3):
        x = 2.7 + c * (cw + 0.1)
        ax.add_patch(mpatches.Rectangle((x, ry), cw, ch,
                                         color=rfill, ec=redge, lw=2))
        ax.text(x + cw/2, ry + ch/2, cell_messages[r][c],
                ha='center', va='center',
                fontsize=12, fontweight='bold', color=rtxt)

# --- Title ---
ax.text(5.5, 5.85, 'AgriConnect: How We Sort Every Crop',
        ha='center', va='center', fontsize=15, fontweight='bold', color='#1a1a2e')

plt.tight_layout(pad=0.3)
plt.savefig('fig5_crop_classification.png', dpi=300, bbox_inches='tight')
print("Done!")
plt.close('all')
