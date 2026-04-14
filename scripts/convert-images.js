#!/usr/bin/env node

/**
 * Script para convertir imágenes a WebP
 * Soporta: JPG, JPEG, PNG, GIF, BMP, TIFF y WebP
 * 
 * Uso:
 *   node scripts/convert-images.js [directorio] [calidad]
 * 
 * Ejemplos:
 *   node scripts/convert-images.js                    (convierte ./images con calidad 80)
 *   node scripts/convert-images.js ./mis-imagenes     (convierte ./mis-imagenes)
 *   node scripts/convert-images.js ./imagenes 90      (calidad 90)
 */

const fs = require('fs');
const path = require('path');

let sharp;
try {
  sharp = require('sharp');
} catch (e) {
  console.error('❌ Error: sharp no está instalado.');
  console.log('\nInstala las dependencias con: npm install');
  process.exit(1);
}

// Argumentos
const targetDir = process.argv[2] || 'images';
const quality = parseInt(process.argv[3]) || 80;

// Validar calidad
if (quality < 1 || quality > 100) {
  console.error('❌ Error: La calidad debe estar entre 1 y 100');
  process.exit(1);
}

// Validar directorio
if (!fs.existsSync(targetDir)) {
  console.error(`❌ Error: El directorio "${targetDir}" no existe`);
  process.exit(1);
}

// Extensiones soportadas
const SUPPORTED_FORMATS = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.tif', '.webp'];

console.log(`📦 Convertidor de imágenes a WebP`);
console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
console.log(`📁 Directorio: ${targetDir}`);
console.log(`🎨 Calidad: ${quality}`);
console.log(`\n🔄 Procesando imágenes...\n`);

// Procesar imágenes
let converted = 0;
let skipped = 0;
let errors = 0;
let totalSize = 0;
let savedSize = 0;

const files = fs.readdirSync(targetDir);
const imageFiles = files.filter(file => 
  SUPPORTED_FORMATS.includes(path.extname(file).toLowerCase())
);

if (imageFiles.length === 0) {
  console.log(`⚠️  No se encontraron imágenes en "${targetDir}"`);
  process.exit(0);
}

// Procesar cada imagen serialmente (para evitar problemas de memoria)
(async () => {
  for (const file of imageFiles) {
    const inputPath = path.join(targetDir, file);
    const fileName = path.parse(file).name;
    const outputPath = path.join(targetDir, `${fileName}.webp`);
    const ext = path.extname(file).toLowerCase();

    try {
      // Obtener tamaño original
      const inputStats = fs.statSync(inputPath);
      const inputSize = inputStats.size;
      totalSize += inputSize;

      // Saltar si ya está en WebP
      if (ext === '.webp') {
        console.log(`⏭️  Saltado: ${file} (ya es WebP)`);
        skipped++;
        continue;
      }

      // Convertir imagen
      await sharp(inputPath)
        .webp({ quality })
        .toFile(outputPath);

      const outputStats = fs.statSync(outputPath);
      const outputSize = outputStats.size;
      const saved = inputSize - outputSize;
      savedSize += saved;
      const reduction = ((saved / inputSize) * 100).toFixed(1);

      console.log(`✅ ${file} → ${path.basename(outputPath)}`);
      console.log(`   Tamaño: ${(inputSize / 1024).toFixed(2)}KB → ${(outputSize / 1024).toFixed(2)}KB (${reduction}% menor)\n`);

      converted++;

      // Eliminar archivo original
      fs.unlinkSync(inputPath);

    } catch (err) {
      console.error(`❌ Error al convertir ${file}: ${err.message}\n`);
      errors++;
    }
  }

  // Resumen
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`📊 Resumen:`);
  console.log(`   ✅ Convertidas: ${converted}`);
  console.log(`   ⏭️  Saltadas: ${skipped}`);
  console.log(`   ❌ Errores: ${errors}`);
  
  if (converted > 0) {
    console.log(`\n📉 Optimización:`);
    console.log(`   Tamaño antes: ${(totalSize / (1024 * 1024)).toFixed(2)}MB`);
    console.log(`   Espacio ahorrado: ${(savedSize / (1024 * 1024)).toFixed(2)}MB`);
    const totalReduction = ((savedSize / totalSize) * 100).toFixed(1);
    console.log(`   Reducción total: ${totalReduction}%`);
  }

  console.log(`\n✨ ¡Listo! Las imágenes WebP están en "${targetDir}"`);
})();
