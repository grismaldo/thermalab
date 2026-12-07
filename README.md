<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img alt="Grismaldo Bope. Portoviejo, Ecuador." src="assets/banner-light.svg" width="100%">
</picture>

# ThermaLab

Laboratorio virtual de transferencia de calor: conducción, convección y radiación.

<p>
  <img alt="React" src="https://img.shields.io/badge/React-087EA4?style=flat-square&logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-0E7490?style=flat-square&logo=tailwindcss&logoColor=white">
  <a href="https://thermalab.grismaldo.com"><img alt="Sitio" src="https://img.shields.io/badge/sitio-en_vivo-0f766e?style=flat-square"></a>
</p>


## Qué es

Consola para mover variables y ver el fenómeno: perfiles, diagramas y la fórmula sustituida. Sirve en [thermalab.grismaldo.com](https://thermalab.grismaldo.com).

## Funciones

- Conducción en pared plana, multicapa, cilindro y esfera.
- Convección forzada y natural, con los números que usa el módulo.
- Radiación de cuerpo negro y superficies.
- Historial en el navegador, CSV y un informe para imprimir.
- Pruebas de la física con Vitest.

## Captura

La imagen de Open Graph del repo, `public/og.png`:

<img alt="Panel de ThermaLab: conducción, perfil de temperatura y comparación de materiales." src="public/og.png" width="100%">

## Stack

React, Vite, TypeScript y Tailwind CSS. Gráficos con Recharts. Componentes sobre la base UI del `package.json` (`@ui-sdk/react`, shadcn).

## En local

```bash
npm install
npm run dev
npm test
npm run build
```

## Estructura

`src/features/conduction`, `src/features/convection`, `src/features/radiation`, `src/lib` (cálculos, materiales, fluidos) y `src/views`.

## Autor

Grismaldo Bope. La g del banner es su signo.

[grismaldo.com](https://www.grismaldo.com)
