import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    fontFamily: {
      mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
    },
    extend: {
      colors: {
        // Deep blue-black base — the slightly purple cast is the Focus Desk identity
        'rs-bg':            '#0d0d14',
        'rs-surface':       '#13131e',
        'rs-surface-raised':'#1a1a2e',
        'rs-border':        '#252538',
        // Two-accent system
        'rs-accent':        '#7c6af5',  // purple/indigo — logo, titles, navigation, selection
        'rs-amber':         '#e8961e',  // warm amber/orange — Must Play, Crates, energy signals
        // Text
        'rs-text':          '#e8e4f4',  // slightly purple-tinted warm white
        'rs-muted':         '#7870a0',  // muted purple-gray
        // Status
        'rs-active':        '#3dd68c',  // green — on air
        'rs-parked':        '#52506a',  // muted — parked stations
      },
    },
  },
  plugins: [],
} satisfies Config
