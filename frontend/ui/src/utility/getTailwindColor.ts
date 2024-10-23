// getTailwindColor.ts
import resolveConfig from 'tailwindcss/resolveConfig';

let fullConfig: any;

async function initConfig() {
  const module = await import('../../tailwind.config.js');
  const tailwindConfig = module.default || module;
  fullConfig = resolveConfig(tailwindConfig);
}

initConfig();

export const getTailwindColor = (color: string): string => {
  if (!fullConfig) {
    console.warn('Tailwind config not yet loaded');
    return color;
  }

  const [namespace, shade] = color.split('-');
  if (shade) {
    return fullConfig.theme.colors[namespace]?.[shade] || color;
  }
  return fullConfig.theme.colors[namespace] || color;
};
