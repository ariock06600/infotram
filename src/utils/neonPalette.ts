import type { CouleurNiveau } from '../config/emploiDuTemps';

export interface NeonColorTokens {
  topBar: string;
  headingText: string;
  divider: string;
  columnBorder: string;
  columnGlow: string;
  buttonBorder: string;
  buttonBg: string;
  buttonText: string;
  dayFrame: string;
  solidAction: string;
  softPanel: string;
  accentHexDark: string;
  accentHexLight: string;
}

/**
 * Curated 80s retro-neon color pairs for BOTH Dark Mode (vivid luminous neon)
 * and Light Mode (deep saturated WCAG AA ink on bright daylight paper).
 */
export const NEON_PALETTE: Record<CouleurNiveau, NeonColorTokens> = {
  magenta: {
    topBar: 'bg-[#c8148c] dark:bg-[#ff2bd6]',
    headingText: 'text-[#b50e7d] dark:text-[#ff4ee0]',
    divider: 'bg-[#c8148c]/35 dark:bg-[#ff2bd6]/55',
    columnBorder:
      'border-[#c8148c]/35 dark:border-[#ff2bd6]/30 hover:border-[#c8148c]/65 dark:hover:border-[#ff2bd6]/60',
    columnGlow:
      'shadow-[0_6px_24px_rgba(200,20,140,0.08)] dark:shadow-[0_0_28px_rgba(255,43,214,0.16)]',
    buttonBorder:
      'border-[#c8148c]/55 dark:border-[#ff2bd6]/75 hover:border-[#a30c71] dark:hover:border-[#ff6be4]',
    buttonBg:
      'bg-[#fff5fb] hover:bg-[#ffe8f6] dark:bg-[#190922]/85 dark:hover:bg-[#2a0d38]/95',
    buttonText: 'text-[#8c0a60] dark:text-[#ff7de8]',
    dayFrame:
      'border-[#c8148c]/45 bg-white text-[#7a0a54] dark:border-[#ff2bd6]/65 dark:bg-[#110619] dark:text-[#ffd6f7]',
    solidAction:
      'bg-[#c8148c] hover:bg-[#a80f75] text-white dark:bg-[#e81bc2] dark:hover:bg-[#ff3bdc] dark:text-white',
    softPanel:
      'bg-[#fff5fb] border-[#c8148c]/30 dark:bg-[#1a0a24]/85 dark:border-[#ff2bd6]/40',
    accentHexDark: '#ff2bd6',
    accentHexLight: '#c8148c',
  },
  cyan: {
    topBar: 'bg-[#007a99] dark:bg-[#00e5ff]',
    headingText: 'text-[#006b87] dark:text-[#2ef0ff]',
    divider: 'bg-[#007a99]/35 dark:bg-[#00e5ff]/55',
    columnBorder:
      'border-[#007a99]/35 dark:border-[#00e5ff]/30 hover:border-[#007a99]/65 dark:hover:border-[#00e5ff]/60',
    columnGlow:
      'shadow-[0_6px_24px_rgba(0,122,153,0.08)] dark:shadow-[0_0_28px_rgba(0,229,255,0.15)]',
    buttonBorder:
      'border-[#007a99]/55 dark:border-[#00e5ff]/75 hover:border-[#005f78] dark:hover:border-[#6ff3ff]',
    buttonBg:
      'bg-[#f2fcff] hover:bg-[#e2f8ff] dark:bg-[#061c26]/85 dark:hover:bg-[#0b2c3b]/95',
    buttonText: 'text-[#00556b] dark:text-[#66f3ff]',
    dayFrame:
      'border-[#007a99]/45 bg-white text-[#004f63] dark:border-[#00e5ff]/65 dark:bg-[#05141c] dark:text-[#d6fbff]',
    solidAction:
      'bg-[#007a99] hover:bg-[#00627a] text-white dark:bg-[#00b8d4] dark:hover:bg-[#00d8f5] dark:text-[#04141c]',
    softPanel:
      'bg-[#f2fcff] border-[#007a99]/30 dark:bg-[#071c26]/85 dark:border-[#00e5ff]/40',
    accentHexDark: '#00e5ff',
    accentHexLight: '#007a99',
  },
  green: {
    topBar: 'bg-[#087f4f] dark:bg-[#00e676]',
    headingText: 'text-[#066e44] dark:text-[#2cf08f]',
    divider: 'bg-[#087f4f]/35 dark:bg-[#00e676]/55',
    columnBorder:
      'border-[#087f4f]/35 dark:border-[#00e676]/30 hover:border-[#087f4f]/65 dark:hover:border-[#00e676]/60',
    columnGlow:
      'shadow-[0_6px_24px_rgba(8,127,79,0.08)] dark:shadow-[0_0_28px_rgba(0,230,118,0.14)]',
    buttonBorder:
      'border-[#087f4f]/55 dark:border-[#00e676]/75 hover:border-[#055e3a] dark:hover:border-[#5effab]',
    buttonBg:
      'bg-[#f2fdf7] hover:bg-[#e3faee] dark:bg-[#062116]/85 dark:hover:bg-[#0a3322]/95',
    buttonText: 'text-[#055937] dark:text-[#68f7b0]',
    dayFrame:
      'border-[#087f4f]/45 bg-white text-[#044d2f] dark:border-[#00e676]/65 dark:bg-[#04160f] dark:text-[#d4ffe8]',
    solidAction:
      'bg-[#087f4f] hover:bg-[#066840] text-white dark:bg-[#00c967] dark:hover:bg-[#19e380] dark:text-[#031c11]',
    softPanel:
      'bg-[#f2fdf7] border-[#087f4f]/30 dark:bg-[#062116]/85 dark:border-[#00e676]/40',
    accentHexDark: '#00e676',
    accentHexLight: '#087f4f',
  },
  violet: {
    topBar: 'bg-[#6d28d9] dark:bg-[#b94aff]',
    headingText: 'text-[#5b21b6] dark:text-[#cc78ff]',
    divider: 'bg-[#6d28d9]/35 dark:bg-[#b94aff]/55',
    columnBorder:
      'border-[#6d28d9]/35 dark:border-[#b94aff]/30 hover:border-[#6d28d9]/65 dark:hover:border-[#b94aff]/60',
    columnGlow:
      'shadow-[0_6px_24px_rgba(109,40,217,0.08)] dark:shadow-[0_0_28px_rgba(185,74,255,0.16)]',
    buttonBorder:
      'border-[#6d28d9]/55 dark:border-[#b94aff]/75 hover:border-[#521ca8] dark:hover:border-[#d68cff]',
    buttonBg:
      'bg-[#f8f5ff] hover:bg-[#efe8ff] dark:bg-[#160a2b]/85 dark:hover:bg-[#231042]/95',
    buttonText: 'text-[#4c1d95] dark:text-[#d899ff]',
    dayFrame:
      'border-[#6d28d9]/45 bg-white text-[#431982] dark:border-[#b94aff]/65 dark:bg-[#100621] dark:text-[#edd6ff]',
    solidAction:
      'bg-[#6d28d9] hover:bg-[#5b21b6] text-white dark:bg-[#a636f5] dark:hover:bg-[#bd5eff] dark:text-white',
    softPanel:
      'bg-[#f8f5ff] border-[#6d28d9]/30 dark:bg-[#160a2b]/85 dark:border-[#b94aff]/40',
    accentHexDark: '#b94aff',
    accentHexLight: '#6d28d9',
  },
  orange: {
    topBar: 'bg-[#c25400] dark:bg-[#ff9f1c]',
    headingText: 'text-[#a84800] dark:text-[#ffb347]',
    divider: 'bg-[#c25400]/35 dark:bg-[#ff9f1c]/55',
    columnBorder:
      'border-[#c25400]/35 dark:border-[#ff9f1c]/30 hover:border-[#c25400]/65 dark:hover:border-[#ff9f1c]/60',
    columnGlow:
      'shadow-[0_6px_24px_rgba(194,84,0,0.08)] dark:shadow-[0_0_28px_rgba(255,159,28,0.15)]',
    buttonBorder:
      'border-[#c25400]/55 dark:border-[#ff9f1c]/75 hover:border-[#994100] dark:hover:border-[#ffc266]',
    buttonBg:
      'bg-[#fff8f0] hover:bg-[#ffeedb] dark:bg-[#241404]/85 dark:hover:bg-[#382006]/95',
    buttonText: 'text-[#8c3b00] dark:text-[#ffc266]',
    dayFrame:
      'border-[#c25400]/45 bg-white text-[#7a3300] dark:border-[#ff9f1c]/65 dark:bg-[#1a0e03] dark:text-[#ffe4bd]',
    solidAction:
      'bg-[#c25400] hover:bg-[#a34600] text-white dark:bg-[#f08b00] dark:hover:bg-[#ffa224] dark:text-[#1c0f02]',
    softPanel:
      'bg-[#fff8f0] border-[#c25400]/30 dark:bg-[#241404]/85 dark:border-[#ff9f1c]/40',
    accentHexDark: '#ff9f1c',
    accentHexLight: '#c25400',
  },
};
