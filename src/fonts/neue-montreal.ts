import localFont from 'next/font/local';

export const neueMontreal = localFont({
  src: [
    { path: './NeueMontreal/NeueMontreal-Light.woff2', weight: '300', style: 'normal' },
    { path: './NeueMontreal/NeueMontreal-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: './NeueMontreal/NeueMontreal-Regular.woff2', weight: '400', style: 'normal' },
    { path: './NeueMontreal/NeueMontreal-Italic.woff2', weight: '400', style: 'italic' },
    { path: './NeueMontreal/NeueMontreal-Medium.woff2', weight: '500', style: 'normal' },
    { path: './NeueMontreal/NeueMontreal-MediumItalic.woff2', weight: '500', style: 'italic' },
    { path: './NeueMontreal/NeueMontreal-Bold.woff2', weight: '700', style: 'normal' },
    { path: './NeueMontreal/NeueMontreal-BoldItalic.woff2', weight: '700', style: 'italic' },
  ],
  variable: '--font-neue-montreal',
  display: 'swap',
});
