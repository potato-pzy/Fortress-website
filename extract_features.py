import re

with open("src/app/page.tsx", "r") as f:
    lines = f.readlines()

# Find GridVisual
grid_start = -1
grid_end = -1
for i, line in enumerate(lines):
    if line.startswith("const GridVisual = React.memo(function GridVisual() {"):
        grid_start = i
    if grid_start != -1 and line.startswith("});"):
        grid_end = i
        break

grid_visual_content = "".join(lines[grid_start:grid_end+1])

# Find FEATURES section
feat_start = -1
feat_end = -1
for i, line in enumerate(lines):
    if "{/* FEATURES */}" in line:
        feat_start = i
    if "{/* PRICING */}" in line:
        # We want to end right before PRICING
        feat_end = i - 1
        # walk back empty lines
        while feat_end > 0 and not lines[feat_end].strip():
            feat_end -= 1
        break

features_content = "".join(lines[feat_start+1:feat_end+1])

# Write FeaturesSection.tsx
features_file_content = f""""use client";

import React, {{ useState, useEffect }} from 'react';

{grid_visual_content}

export type FeaturesSectionProps = {{
  featureParticles: any[];
  dashBarsHeights: number[];
}};

export function FeaturesSection({{ featureParticles, dashBarsHeights }}: FeaturesSectionProps) {{
  return (
    <>
{features_content}
    </>
  );
}}
"""

with open("src/components/landing/FeaturesSection.tsx", "w") as f:
    f.write(features_file_content)

# Modify page.tsx
# We must delete backwards so indices don't shift
new_lines = lines[:]
del new_lines[feat_start:feat_end+1]

# Insert the component where FEATURES used to be
insert_idx = feat_start
new_lines.insert(insert_idx, "      {/* FEATURES */}\n      <FeaturesSection featureParticles={featureParticles} dashBarsHeights={dashBarsHeights} />\n\n")

# Delete GridVisual
# find the new indices for grid visual
grid_start = -1
grid_end = -1
for i, line in enumerate(new_lines):
    if line.startswith("const GridVisual = React.memo(function GridVisual() {"):
        grid_start = i
    if grid_start != -1 and line.startswith("});"):
        grid_end = i
        break

if grid_start != -1:
    del new_lines[grid_start:grid_end+1]

# Add import at the top
import_idx = -1
for i, line in enumerate(new_lines):
    if line.startswith("import { LandingNavbar }"):
        import_idx = i
        break

if import_idx != -1:
    new_lines.insert(import_idx, "import { FeaturesSection } from '@/components/landing/FeaturesSection';\n")

with open("src/app/page.tsx", "w") as f:
    f.writelines(new_lines)

print("FeaturesSection extracted")
