export const AnimatedIcons: Record<string, string> = {
  'Wind Energy': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.4));">
  <defs>
    <linearGradient id="tower-grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#cbd5e1" />
      <stop offset="50%" stop-color="#f8fafc" />
      <stop offset="100%" stop-color="#64748b" />
    </linearGradient>
    <linearGradient id="blade-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#94a3b8" />
    </linearGradient>
    <radialGradient id="hub-grad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f1f5f9" />
      <stop offset="100%" stop-color="#475569" />
    </radialGradient>
  </defs>
  <style>
    @keyframes spin { 100% { transform: rotate(360deg); } }
    .blades { transform-origin: 12px 9px; animation: spin 2.5s linear infinite; }
  </style>
  <ellipse cx="12" cy="21" rx="6" ry="2" fill="#22c55e" />
  <path d="M10.5 21L11.5 9h1l1.5 12Z" fill="url(#tower-grad)" />
  <g class="blades">
    <path d="M12 9C12 9 8 2 10 1C11.5 0.5 12 9 12 9Z" fill="url(#blade-grad)" stroke="#64748b" stroke-width="0.5"/>
    <path d="M12 9C12 9 19 12 21 13C22.5 14 12 9 12 9Z" fill="url(#blade-grad)" stroke="#64748b" stroke-width="0.5"/>
    <path d="M12 9C12 9 7 17 6 15.5C4.5 14 12 9 12 9Z" fill="url(#blade-grad)" stroke="#64748b" stroke-width="0.5"/>
    <circle cx="12" cy="9" r="1.5" fill="url(#hub-grad)" />
  </g>
</svg>`,

  'Construction': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.4));">
  <defs>
    <linearGradient id="crane-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fbbf24" />
      <stop offset="100%" stop-color="#b45309" />
    </linearGradient>
    <linearGradient id="glass-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#60a5fa" />
      <stop offset="50%" stop-color="#2563eb" />
      <stop offset="100%" stop-color="#1e3a8a" />
    </linearGradient>
  </defs>
  <style>
    @keyframes hook-drop { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(4px); } }
    .hook { animation: hook-drop 3s ease-in-out infinite; }
  </style>
  <rect x="2" y="10" width="8" height="12" fill="url(#glass-grad)" rx="1" stroke="#1d4ed8" stroke-width="0.5"/>
  <rect x="4" y="12" width="4" height="2" fill="#bfdbfe" opacity="0.4"/>
  <rect x="4" y="16" width="4" height="2" fill="#bfdbfe" opacity="0.4"/>
  <path d="M14 22V6L22 2" stroke="url(#crane-grad)" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M10 8h10" stroke="url(#crane-grad)" stroke-width="2" stroke-linecap="round"/>
  <g class="hook">
    <path d="M18 8v8" stroke="#9ca3af" stroke-width="1.5"/>
    <path d="M17 16h2v2h-2z" fill="#374151" stroke="#111827" stroke-width="0.5"/>
    <path d="M18 18v1.5a1.5 1.5 0 0 1-1.5 1.5" stroke="#374151" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,

  'Network & Data Center': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.3));">
  <defs>
    <linearGradient id="server-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6b7280" />
      <stop offset="100%" stop-color="#1f2937" />
    </linearGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-color="#000" flood-opacity="0.5" />
    </filter>
  </defs>
  <style>
    @keyframes pulse-link-real { 0%, 100% { stroke: #4b5563; stroke-width: 1.5; filter: none; } 50% { stroke: #60a5fa; stroke-width: 2.5; filter: drop-shadow(0 0 3px #60a5fa); } }
    .link-1 { animation: pulse-link-real 2s infinite; animation-delay: 0s; }
    .link-2 { animation: pulse-link-real 2s infinite; animation-delay: 0.6s; }
  </style>
  <path d="M12 8v4h6v2" class="link-1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M12 12H6v2" class="link-2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="14" y="14" width="8" height="6" rx="1.5" fill="url(#server-grad)" filter="url(#shadow)"/>
  <circle cx="16" cy="17" r="1.5" fill="#10b981"/>
  <rect x="2" y="14" width="8" height="6" rx="1.5" fill="url(#server-grad)" filter="url(#shadow)"/>
  <circle cx="4" cy="17" r="1.5" fill="#3b82f6"/>
  <rect x="8" y="2" width="8" height="6" rx="1.5" fill="url(#server-grad)" filter="url(#shadow)"/>
  <circle cx="10" cy="5" r="1.5" fill="#f59e0b"/>
</svg>`,

  'IT Infrastructure': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.3));">
  <defs>
    <linearGradient id="server-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6b7280" />
      <stop offset="100%" stop-color="#1f2937" />
    </linearGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-color="#000" flood-opacity="0.5" />
    </filter>
  </defs>
  <style>
    @keyframes pulse-link-real { 0%, 100% { stroke: #4b5563; stroke-width: 1.5; filter: none; } 50% { stroke: #60a5fa; stroke-width: 2.5; filter: drop-shadow(0 0 3px #60a5fa); } }
    .link-1 { animation: pulse-link-real 2s infinite; animation-delay: 0s; }
    .link-2 { animation: pulse-link-real 2s infinite; animation-delay: 0.6s; }
  </style>
  <path d="M12 8v4h6v2" class="link-1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M12 12H6v2" class="link-2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="14" y="14" width="8" height="6" rx="1.5" fill="url(#server-grad)" filter="url(#shadow)"/>
  <circle cx="16" cy="17" r="1.5" fill="#10b981"/>
  <rect x="2" y="14" width="8" height="6" rx="1.5" fill="url(#server-grad)" filter="url(#shadow)"/>
  <circle cx="4" cy="17" r="1.5" fill="#3b82f6"/>
  <rect x="8" y="2" width="8" height="6" rx="1.5" fill="url(#server-grad)" filter="url(#shadow)"/>
  <circle cx="10" cy="5" r="1.5" fill="#f59e0b"/>
</svg>`,

  'Data Centers': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 5px rgba(0,0,0,0.5));">
  <defs>
    <linearGradient id="rack-grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#374151" />
      <stop offset="15%" stop-color="#6b7280" />
      <stop offset="50%" stop-color="#1f2937" />
      <stop offset="85%" stop-color="#4b5563" />
      <stop offset="100%" stop-color="#111827" />
    </linearGradient>
    <linearGradient id="panel-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#111827" />
      <stop offset="100%" stop-color="#030712" />
    </linearGradient>
  </defs>
  <style>
    @keyframes led-g { 0%, 100% { fill: #10b981; filter: drop-shadow(0 0 2px #10b981); opacity: 1; } 50% { fill: #064e3b; filter: none; opacity: 0.4; } }
    @keyframes led-b { 0%, 100% { fill: #3b82f6; filter: drop-shadow(0 0 2px #3b82f6); opacity: 1; } 50% { fill: #1e3a8a; filter: none; opacity: 0.4; } }
    @keyframes led-r { 0%, 100% { fill: #ef4444; filter: drop-shadow(0 0 2px #ef4444); opacity: 1; } 50% { fill: #7f1d1d; filter: none; opacity: 0.4; } }
    .led-1 { animation: led-g 1.5s infinite; animation-delay: 0s; }
    .led-2 { animation: led-b 1.5s infinite; animation-delay: 0.4s; }
    .led-3 { animation: led-r 1.5s infinite; animation-delay: 0.8s; }
  </style>
  <rect x="3" y="1" width="18" height="22" rx="2" fill="url(#rack-grad)"/>
  <rect x="4" y="3" width="16" height="5" rx="0.5" fill="url(#panel-grad)"/>
  <circle cx="6" cy="5.5" r="1" class="led-1"/>
  <circle cx="8" cy="5.5" r="1" class="led-2"/>
  <rect x="12" y="4.5" width="6" height="2" fill="#374151"/>
  <rect x="4" y="9" width="16" height="5" rx="0.5" fill="url(#panel-grad)"/>
  <circle cx="6" cy="11.5" r="1" class="led-3"/>
  <circle cx="8" cy="11.5" r="1" class="led-1"/>
  <rect x="12" y="10.5" width="6" height="2" fill="#374151"/>
  <rect x="4" y="15" width="16" height="5" rx="0.5" fill="url(#panel-grad)"/>
  <circle cx="6" cy="17.5" r="1" class="led-2"/>
  <circle cx="8" cy="17.5" r="1" class="led-1"/>
  <rect x="12" y="16.5" width="6" height="2" fill="#374151"/>
</svg>`,

  'AV & Multimedia': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.5));">
  <defs>
    <linearGradient id="board-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#374151" />
      <stop offset="100%" stop-color="#111827" />
    </linearGradient>
    <linearGradient id="stripe-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#d1d5db" />
    </linearGradient>
  </defs>
  <style>
    @keyframes clap-real { 0%, 100% { transform: rotate(0deg); } 15% { transform: rotate(-22deg); } 25% { transform: rotate(0deg); } }
    .top-board-real { transform-origin: 2px 9px; animation: clap-real 3.5s infinite; }
  </style>
  <rect x="2" y="9" width="20" height="12" rx="1" fill="url(#board-grad)" stroke="#111827" stroke-width="0.5"/>
  <rect x="4" y="11" width="16" height="8" rx="0.5" fill="#030712"/>
  <g class="top-board-real">
    <rect x="2" y="4" width="20" height="4" rx="0.5" fill="url(#board-grad)"/>
    <path d="M4 4l3 4M9 4l3 4M14 4l3 4M19 4l3 4" stroke="url(#stripe-grad)" stroke-width="2.5"/>
  </g>
</svg>`,

  'Construction Management': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.3));">
  <defs>
    <linearGradient id="wood-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#b45309" />
      <stop offset="100%" stop-color="#78350f" />
    </linearGradient>
    <linearGradient id="clip-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e5e7eb" />
      <stop offset="100%" stop-color="#6b7280" />
    </linearGradient>
    <linearGradient id="paper-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#f3f4f6" />
    </linearGradient>
  </defs>
  <style>
    @keyframes draw-check-real { 0%, 20% { stroke-dasharray: 20; stroke-dashoffset: 20; opacity: 0; } 40%, 80% { stroke-dasharray: 20; stroke-dashoffset: 0; opacity: 1; filter: drop-shadow(0 1px 2px rgba(16,185,129,0.5)); } 100% { opacity: 0; } }
    .check-real { animation: draw-check-real 4s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
  </style>
  <rect x="4" y="3" width="16" height="19" rx="1.5" fill="url(#wood-grad)"/>
  <rect x="6" y="5" width="12" height="15" fill="url(#paper-grad)" rx="0.5"/>
  <rect x="9" y="1" width="6" height="4" rx="1" fill="url(#clip-grad)" stroke="#4b5563" stroke-width="0.5"/>
  <path d="M8 8h8" stroke="#d1d5db" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M8 12h8" stroke="#d1d5db" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M8 16h8" stroke="#d1d5db" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M8 11.5l2 2 4-4" class="check-real" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,

  'Port Construction': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.3));">
  <defs>
    <linearGradient id="anchor-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9ca3af" />
      <stop offset="100%" stop-color="#374151" />
    </linearGradient>
  </defs>
  <circle cx="12" cy="4" r="2" stroke="url(#anchor-grad)" stroke-width="2"/>
  <path d="M12 6v14M8 10h8" stroke="url(#anchor-grad)" stroke-width="2" stroke-linecap="round"/>
  <path d="M6 14c0 4 3 6 6 6s6-2 6-6" stroke="url(#anchor-grad)" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M4 14l2-2 2 2" fill="url(#anchor-grad)"/>
  <path d="M16 14l2-2 2 2" fill="url(#anchor-grad)"/>
</svg>`,

  'Industrial Equipment': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.3));">
  <defs>
    <linearGradient id="equip-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#b45309" />
    </linearGradient>
  </defs>
  <path d="M4 22V8l5-4v4l5-4v4l5-4v12H4z" fill="url(#equip-grad)"/>
  <rect x="7" y="14" width="2" height="4" fill="#111827"/>
  <rect x="12" y="14" width="2" height="4" fill="#111827"/>
  <path d="M20 22h-1.5v-3h1.5v3z" fill="#111827"/>
</svg>`,

  'Industrial Tools': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.3));">
  <defs>
    <linearGradient id="tool-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#d1d5db" />
      <stop offset="100%" stop-color="#4b5563" />
    </linearGradient>
  </defs>
  <path d="M14.7 10.7a4 4 0 0 0-4-4l-7.2 7.2a2 2 0 1 0 2.8 2.8l7.2-7.2a4 4 0 0 0-1.2-5z" fill="url(#tool-grad)"/>
  <circle cx="17.5" cy="6.5" r="3.5" fill="none" stroke="url(#tool-grad)" stroke-width="2"/>
  <path d="M16 5l3 3" stroke="#111827" stroke-width="2" stroke-linecap="round"/>
</svg>`,

  'Industrial Materials': `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" style="display:block; margin: 0 auto; filter: drop-shadow(0 3px 4px rgba(0,0,0,0.3));">
  <defs>
    <linearGradient id="mat-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9ca3af" />
      <stop offset="100%" stop-color="#4b5563" />
    </linearGradient>
  </defs>
  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="url(#mat-grad)" stroke="#1f2937" stroke-width="1.5"/>
  <path d="M3.27 6.96L12 12.01l8.73-5.05" stroke="#1f2937" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M12 22.08V12" stroke="#1f2937" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
};
