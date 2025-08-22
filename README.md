# Digit Ads - Sitio Web de Marketing Digital

Un sitio web moderno y profesional para Digit Ads, especializado en marketing digital, video ads, social media marketing y campañas de Google & Meta Ads.

## 🚀 Características

- **Next.js 14** con App Router
- **TypeScript** estricto para mayor seguridad
- **TailwindCSS** con diseño personalizado
- **Estilo cinematográfico** con fondo oscuro y efectos visuales
- **Totalmente responsive** para todos los dispositivos
- **Accesible** con ARIA labels y focus states
- **Calculadora ROI interactiva** con métricas reales
- **Formulario de contacto** con validación
- **SEO optimizado** con metadata completa

## 📱 Páginas y Componentes

### Páginas Principales
- **/** - Landing page con Hero, Servicios, Casos de éxito, Calculadora ROI, Testimonios y Contacto
- **/privacy** - Política de privacidad

### Componentes Principales
- `Hero.tsx` - Sección principal con CTA y efectos de partículas
- `Services.tsx` - Grid de servicios ofrecidos
- `CaseStudies.tsx` - Casos de éxito con métricas antes/después
- `RoiCalculator.tsx` - Calculadora interactiva de ROI
- `Testimonials.tsx` - Testimonios de clientes
- `ContactForm.tsx` - Formulario de contacto con validación
- `Footer.tsx` - Footer con enlaces y redes sociales

### Componentes UI
- `Button.tsx` - Botón reutilizable con variantes
- `Card.tsx` - Tarjeta con efectos glass y hover
- `Input.tsx` - Input con validación y estados de error
- `Select.tsx` - Select personalizado
- `Slider.tsx` - Slider para presupuesto con input numérico

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd digit-ads
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. **Ejecutar en desarrollo**
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

4. **Abrir en el navegador**
```
http://localhost:3000
```

## 📊 Calculadora ROI

La calculadora incluye:

- **Inputs principales**: Presupuesto, Plataforma, Objetivo, AOV
- **Opciones avanzadas**: CPM, CTR, CVR personalizados
- **Presets de plataforma**: Meta Ads, Google Ads, TikTok
- **Casos de prueba**: 3 escenarios predefinidos
- **Cálculos en tiempo real**: Impresiones, clics, conversiones, ingresos, CAC, ROAS, ROI
- **Rango de confianza**: ±15% en métricas clave
- **Funcionalidades UX**: Reset, copiar snapshot, validación inline

### Fórmulas utilizadas:
```
impresiones = (presupuesto / cpm) * 1000
clics = impresiones * ctr
conversiones = clics * cvr
ingresos = conversiones * aov
cac = presupuesto / conversiones
roas = ingresos / presupuesto
roi = (ingresos - presupuesto) / presupuesto
```

## 🎨 Estilo Visual

- **Paleta de colores**: Fondo slate oscuro con acentos azules
- **Efectos**: Glass morphism, gradientes, partículas flotantes
- **Tipografía**: Inter para máxima legibilidad
- **Animaciones**: Motion-safe con preferencias del usuario
- **Microinteracciones**: Hover states, focus visible, transiciones suaves

## 📱 Responsive Design

- **Mobile First**: Diseño optimizado para dispositivos móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid adaptativo**: Layouts que se ajustan automáticamente
- **Touch friendly**: Inputs grandes y espaciado adecuado para móvil

## ♿ Accesibilidad

- **ARIA labels**: Etiquetas descriptivas para screen readers
- **Focus states**: Indicadores visuales claros de focus
- **Contraste**: Ratios de contraste que cumplen WCAG AA
- **Semántica**: HTML semántico correcto
- **Motion**: Respeto a preferencias de movimiento reducido

## 🧪 Testing

### Casos de prueba incluidos:
1. **Meta Ads - Presupuesto Medio**: 10,000 MXN, AOV 800 MXN
2. **Google Ads - Presupuesto Alto**: 25,000 MXN, AOV 1,200 MXN  
3. **TikTok Ads - Presupuesto Bajo**: 8,000 MXN, AOV 500 MXN

### Validación:
- TypeScript estricto sin errores
- ESLint + Prettier para calidad de código
- Validación de formularios con Zod
- Manejo de errores robusto

## 🚀 Build y Deploy

```bash
# Build de producción
npm run build

# Verificar build
npm run type-check

# Linting
npm run lint

# Iniciar servidor de producción
npm start
```

## 📁 Estructura del Proyecto

```
digit-ads/
├── app/
│   ├── api/contact/route.ts
│   ├── privacy/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Slider.tsx
│   ├── CaseStudies.tsx
│   ├── ContactForm.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── RoiCalculator.tsx
│   ├── Services.tsx
│   └── Testimonials.tsx
├── lib/
│   ├── data.ts
│   ├── format.ts
│   ├── roi.ts
│   ├── roi.testcases.ts
│   ├── roiPresets.ts
│   └── types.ts
├── public/
├── .eslintrc.json
├── .prettierrc
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🔧 Configuración

### TailwindCSS
- Colores personalizados para tema oscuro
- Tipografía Inter
- Animaciones y keyframes personalizados
- Sistema de espaciado consistente

### TypeScript
- Configuración estricta
- Path mapping para imports
- Tipos completos para toda la aplicación

### Next.js
- App Router (experimental)
- Optimización de imágenes
- API routes para backend

## 📈 Métricas y Performance

- **Lighthouse**: Objetivo ≥90 en todas las categorías
- **Core Web Vitals**: Optimizado para LCP, FID, CLS
- **Bundle size**: Optimizado con tree shaking
- **Images**: Optimización automática con Next.js Image

## 🌟 Próximas Mejoras

- [ ] Dashboard de analytics
- [ ] Blog integrado
- [ ] Sistema de chat en vivo
- [ ] Integración con CRM
- [ ] A/B testing de landing pages
- [ ] PWA capabilities

## 📄 Licencia

Este proyecto es propiedad de Digit Ads. Todos los derechos reservados.

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Contacto

**Digit Ads**
- Email: hola@digit-ads.com
- Ubicación: Ciudad de México, México
- Sitio web: [digit-ads.com](https://digit-ads.com)

---

Desarrollado con ❤️ por el equipo de Digit Ads
