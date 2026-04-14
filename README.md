# Details With Love - Catálogo Digital Plantilla

Plantilla minimalista y optimizada para crear catálogos digitales de negocios artesanales. Diseño futurista, responsive y super liviano.

## 🎯 Características

✨ **Diseño minimalista** - Interfaz futurista con base negra y acentos neon  
📱 **Responsive** - Optimizado para celular y desktop  
⚡ **Ultra rápido** - Imágenes WebP optimizadas  
🎨 **Personalizable** - Datos en JSON para fácil adaptación  
🔗 **Integración WhatsApp** - Botones de pedido directos  
🎡 **Carrusel dinámico** - Galería de productos  
🔦 **Lightbox** - Visualización ampliada de imágenes

## 📁 Estructura del Proyecto

```
.
├── index.html              # Estructura HTML
├── styles.css              # Estilos CSS
├── app.js                  # Lógica JavaScript
├── products.json           # Datos de productos
├── images/                 # Imágenes (formato WebP)
├── scripts/
│   ├── convert-images.js   # Script para convertir a WebP
│   └── README.md           # Documentación del script
├── package.json            # Dependencias npm
└── .gitignore              # Archivos a ignorar en git
```

## 🚀 Inicio Rápido

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar catálogo en `products.json`

```json
{
  "whatsappNumber": "+50557150793",
  "products": [
    {
      "id": 1,
      "name": "Nombre del producto",
      "series": "Categoría",
      "category": "Tipo",
      "price": 100,
      "description": "Descripción...",
      "images": ["images/producto-1.webp"]
    }
  ]
}
```

### 3. Agregar imágenes

- Coloca tus imágenes en la carpeta `images/`
- Formatos soportados: JPG, PNG, GIF, BMP, TIFF

### 4. Optimizar imágenes a WebP

```bash
npm run convert-images
```

Esto convertirá todas las imágenes a WebP automáticamente.

### 5. Abrir en navegador

Abre `index.html` en tu navegador o sirve con un servidor local:

```bash
# Con Python
python -m http.server 8000

# Con Node (http-server)
npx http-server
```

## 🎨 Personalización

### Cambiar colores (variables CSS)

En `styles.css`, modifica las variables en `:root`:

```css
:root {
  --bg: #fffcfe; /* Color de fondo */
  --neon: #ff5faf; /* Color neon principal */
  --text: #2b1d25; /* Color de texto */
}
```

### Cambiar número WhatsApp

En `products.json`:

```json
{
  "whatsappNumber": "+TU_NUMERO_AQUI",
  ...
}
```

### Cambiar calidad de WebP

```bash
npm run convert-images images 90  # Calidad 90 (por defecto 80)
```

## 📱 Responsividad

- **Mobile first**: Optimizado para 460px
- **Desktop**: Se expande a 960px máximo

## 🔧 Scripts npm

| Comando                  | Descripción               |
| ------------------------ | ------------------------- |
| `npm run convert-images` | Convierte imágenes a WebP |
| `npm run convert`        | Alias para convert-images |

## 📊 Optimización

- ✅ Imágenes WebP (25-35% más pequeño que JPG)
- ✅ CSS y JS minificables
- ✅ Carga lazy en imágenes
- ✅ Sin dependencias externas en producción

## 🌍 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge (versiones recientes)
- ✅ iOS 14+
- ✅ Android 5+

## 📝 Variables de Producto

Cada producto en `products.json` debe tener:

- `id` (number) - ID único
- `name` (string) - Nombre del producto
- `series` (string) - Categoría o colección
- `category` (string) - Tipo de producto
- `price` (number) - Precio en moneda local
- `description` (string) - Descripción completa
- `images` (string[]) - Array de rutas de imágenes

## 🛠️ Desarrollo

Para agregar nuevas funcionalidades:

1. Modifica `app.js` para la lógica
2. Actualiza `styles.css` para los estilos
3. Prueba en navegador (F12)

## 📦 Despliegue

La plantilla es totalmente estática (HTML/CSS/JS). Puedes desplegar en:

- Vercel
- Netlify
- GitHub Pages
- Cualquier hosting estático

## 📄 Licencia

Libre para usar y modificar en tus proyectos.

## 💡 Tips

- Mantén tus imágenes en tamaño máximo 1200x1200px antes de convertir
- Usa descriptores claros en los títulos de productos
- Actualiza regularmente los precios en `products.json`
- Prueba en dispositivo móvil real

---

**Creado para Details With Love** ✨
