# Script de Conversión a WebP

Este script convierte automáticamente imágenes a formato WebP para optimizar el catálogo digital.

## Ventajas de WebP

- **25-35% más pequeño** que JPG
- **Mejor compresión** que PNG
- **Carga más rápida** en dispositivos móviles
- **Excelente calidad visual**

## Instalación

Las dependencias ya están instaladas. Si necesitas reinstalarlas:

```bash
npm install
```

## Uso

### Opción 1: Convertir el directorio `images` por defecto

```bash
node scripts/convert-images.js
```

### Opción 2: Convertir un directorio específico

```bash
node scripts/convert-images.js ./mi-directorio
```

### Opción 3: Especificar calidad (1-100, por defecto 80)

```bash
node scripts/convert-images.js ./imagenes 90
```

## Formatos soportados

El script puede convertir desde:

- JPG / JPEG
- PNG
- GIF
- BMP
- TIFF / TIF
- WebP (se salta si ya está en este formato)

Todos se convierten a **WebP**.

## Características

✅ Convierte múltiples formatos  
✅ Muestra progreso de conversión  
✅ Calcula tamaño ahorrado  
✅ Elimina archivos originales automáticamente  
✅ Manejo de errores robusto  
✅ Resumen estadístico final

## Ejemplo de salida

```
📦 Convertidor de imágenes a WebP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📁 Directorio: images
🎨 Calidad: 80

🔄 Procesando imágenes...

✅ producto-1.jpg → producto-1.webp
   Tamaño: 245.32KB → 89.45KB (63.5% menor)

✅ producto-2.png → producto-2.webp
   Tamaño: 512.64KB → 156.23KB (69.5% menor)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 Resumen:
   ✅ Convertidas: 2
   ⏭️  Saltadas: 0
   ❌ Errores: 0

📉 Optimización:
   Tamaño antes: 0.75MB
   Espacio ahorrado: 0.25MB
   Reducción total: 66.7%

✨ ¡Listo! Las imágenes WebP están en "images"
```

## Para otros catálogos

Simplemente copia este script (`scripts/convert-images.js`) a otros proyectos que usen esta plantilla y ejecuta:

```bash
node scripts/convert-images.js
```
