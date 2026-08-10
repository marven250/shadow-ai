# UI Context

## Theme

Dark only, no light mode. The visual language is a dark technical workspace - near-black backgrounds, layered surfaces, and vivid accent colors for interactive elements. 

All colors are defined as CSS custom properties in `globals.css` and mapped to Tailwind tokens via `@theme-line`. Components must use these tokens - no hard-coded hex values or raw Tailwind color classes like zinc-*


### Role                 CSS Variable             Hex/Value
Page background          --bg-canvas              #080809
Surface                  --bg-surface             #111114
Elevated surface         --bg-elevated            #18181c
Subtle surface           --bg-subtle              #1e1e23
Default border           --border-default         #2a2a30
Subtle border            --border-subtle          #3a3a42
Primary Text             --text-primary           #f0f0f4
Secondary Text           --Text-secondary         #c0c0cc
Muted Text               --text-muted             #808090
Faint Text               --text-faint             #505060 
Brand Accent             --accent-primary         #00c8d4
Brand dim                --accent-primary-dim     rgba(0, 200, 212, 0.12)
AI accent                --accent-ai              #6457f9
AI text                  --accent-ai-text         #8b82ff
Error                    --state-error            #ff4d4f
Success                  --state-success          #34d399
Warning                  --state-warning          #fbbf24

Tailwind utility names map to these variables. Use bg-canvas, bg-surface, text-copy-primary, text-copy-muted, border-surface-border, text-brand, bg-accent-dim, etc.

`bg-canvas` is used instead of `bg-base` because Tailwind v4 reserves `text-base` for the default font size; defining a `base` color token would shadow that font-size utility.

