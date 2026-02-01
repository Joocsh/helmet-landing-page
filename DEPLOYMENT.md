# 🚀 Guía de Deployment - RideShield Landing Page

## Opción 1: Vercel (Recomendado - 5 minutos)

### Paso 1: Preparar el Proyecto
\`\`\`bash
# Asegurar que todo está bien
npm run build
npm run lint # Si tienes eslint configurado
\`\`\`

### Paso 2: Conectar a Vercel
**Opción A: Via CLI**
\`\`\`bash
npm i -g vercel
vercel login
vercel
\`\`\`

**Opción B: Via GitHub (Automático)**
1. Push código a GitHub
2. Ve a https://vercel.com/dashboard
3. Click "Add New... → Project"
4. Selecciona tu repositorio
5. Click "Import"

### Paso 3: Configurar Dominio
1. En Vercel Dashboard → Settings → Domains
2. Agregar dominio personalizado
3. Actualizar DNS records según instrucciones

### Paso 4: Actualizar Sitemap
\`\`\`typescript
// /app/sitemap.ts
const baseUrl = 'https://tu-dominio-real.com' // Cambiar aquí
\`\`\`

---

## Opción 2: Docker + Hosting Propio

### Crear Dockerfile
\`\`\`dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy app
COPY .next .next
COPY public public

EXPOSE 3000

CMD ["npm", "start"]
\`\`\`

### Build y Deploy
\`\`\`bash
# Build la aplicación
npm run build

# Build imagen Docker
docker build -t rideshield-landing .

# Run localmente
docker run -p 3000:3000 rideshield-landing

# Push a registry (ej: Docker Hub)
docker tag rideshield-landing username/rideshield-landing
docker push username/rideshield-landing
\`\`\`

---

## Opción 3: Netlify

### Paso 1: Conectar Repositorio
1. Ve a https://app.netlify.com
2. Click "New site from Git"
3. Selecciona tu proveedor (GitHub, GitLab, Bitbucket)
4. Autoriza y selecciona repositorio

### Paso 2: Configurar Build
\`\`\`
Build command: npm run build
Publish directory: .next/out
\`\`\`

### Paso 3: Agregar Environment
Si necesitas variables (recomendado para emails):
\`\`\`
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
\`\`\`

---

## ✅ Post-Deployment Checklist

### SEO & Visibility
- [ ] Verificar sitio en Google Search Console
- [ ] Submit sitemap XML
- [ ] Verificar robots.txt está accesible
- [ ] Test structured data con https://validator.schema.org
- [ ] Agregar en Bing Webmaster Tools

### Analytics & Tracking
- [ ] Google Analytics 4 configurado
- [ ] Google Tag Manager instalado
- [ ] Facebook Pixel agregado (si aplica)
- [ ] Conversion tracking setup
- [ ] Hotjar o similar para heatmaps

### Testing
- [ ] Probar en mobile (DevTools)
- [ ] Probar en tablets
- [ ] Probar todas las CTAs
- [ ] Probar formulario de lead generation
- [ ] Probar links internos
- [ ] Probar links externos
- [ ] Verificar imágenes cargan correctamente

### Performance
- [ ] PageSpeed Insights score >90
- [ ] Lighthouse audit completado
- [ ] Core Web Vitals en verde
- [ ] Tiempo de carga <3 segundos

### Security
- [ ] SSL/TLS certificate válido
- [ ] Headers de seguridad configurados
- [ ] CORS configurado si necesario
- [ ] Validación de formulario en backend

### Legal
- [ ] Privacy Policy agregada
- [ ] Terms of Service agregados
- [ ] Cookie policy (si aplica)
- [ ] GDPR compliance checklist

---

## 🔧 Configuración Post-Deploy

### 1. Agregar Google Analytics 4

Editar `/app/layout.tsx`:
\`\`\`typescript
import Script from 'next/script'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="dark">
      <head>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
\`\`\`

### 2. Configurar Email para Leads

**Opción A: EmailJS**
\`\`\`typescript
// En components/lead-form.tsx
import emailjs from '@emailjs/browser'

// Inicializar (en useEffect)
emailjs.init('PUBLIC_KEY_HERE')

// En handleSubmit
await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', formData)
\`\`\`

**Opción B: Brevo/SendInBlue**
\`\`\`typescript
// En route handler
import brevo from '@getbrevo/brevo'

const apiInstance = new brevo.TransactionalEmailsApi()
apiInstance.sendTransacEmail({
  to: [{ email: formData.email, name: formData.name }],
  subject: 'Información de RideShield',
  // ...
})
\`\`\`

**Opción C: API propia**
\`\`\`typescript
// POST /api/leads
export async function POST(request: Request) {
  const data = await request.json()
  
  // Guardar en DB
  // Enviar email
  
  return Response.json({ success: true })
}
\`\`\`

### 3. Configurar Dominio de Email

Si usas dominio personalizado para emails:
\`\`\`
SPF: v=spf1 include:sendgrid.net ~all
DKIM: [Configurar según proveedor]
CNAME: [Para DNS según proveedor]
\`\`\`

---

## 🚨 Troubleshooting

### Problema: Sitemap no aparece en Search Console
**Solución:**
1. Verifica que sitemap.ts está en `/app/sitemap.ts`
2. URL debe ser: `https://tu-dominio.com/sitemap.xml`
3. Espera 24 horas para que Google lo detecte

### Problema: Images no cargan
**Solución:**
1. Verifica que imagen existe en `/public/helmet-hero.jpg`
2. Regenera imagen con GenerateImage si falta
3. Asegura que rutas de imagen son absolutas

### Problema: Formulario no envía
**Solución:**
1. Verifica que no hay errores en consola
2. Implementa email backend (ver sección anterior)
3. Test con Postman si es API
4. Verifica CORS si es petición cross-origin

### Problema: Animaciones no andan
**Solución:**
1. Verifica que globals.css tiene animaciones
2. Clear browser cache
3. Verifica que Tailwind CSS está importado
4. Revisa que no hay conflictos de clases

---

## 📊 Monitoreo Continuo

### Semana 1
- [ ] 0 errores 404
- [ ] PageSpeed >85
- [ ] 0 console errors
- [ ] Links funcionales

### Semana 2-4
- [ ] 100 leads generados
- [ ] Google indexó la página
- [ ] Apariciones en SERP para keywords
- [ ] Bounce rate <50%

### Mes 2-3
- [ ] Top 10 para keywords principales
- [ ] 500+ leads
- [ ] Engagement rate >2%
- [ ] Conversion rate >3%

---

## 🔐 Security Best Practices

### Headers de Seguridad (Ya incluido en next.config.mjs)
\`\`\`javascript
headers: [
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  }
]
\`\`\`

### Form Validation
- Input sanitization ✅
- HTML5 validation ✅
- Backend validation (recomendado)
- Rate limiting (recomendado)

### HTTPS
- ✅ Vercel auto-configura
- ✅ Redirige HTTP a HTTPS
- ✅ HSTS headers

---

## 🎉 Lanzamiento

### Antes del Lanzamiento (48 horas)
- [ ] URL finalizada
- [ ] Dominio apuntando
- [ ] SSL verificado
- [ ] Todos los tests pasaron
- [ ] Preview QA completado

### Día del Lanzamiento
- [ ] Monitor uptime
- [ ] Monitor error logs
- [ ] Responder enquiries
- [ ] Tweet/publicar en redes

### Post-Lanzamiento
- [ ] Recopilar feedback
- [ ] Fix bugs urgentes
- [ ] Optimizar CTAs si es necesario
- [ ] Escalar en Google Search Console

---

## 📞 Support & Resources

### Documentación
- Next.js: https://nextjs.org/docs
- Vercel: https://vercel.com/docs
- Tailwind: https://tailwindcss.com/docs

### Tools
- Vercel CLI: `npm i -g vercel`
- Next.js CLI: Built-in
- Docker: https://docker.com

### Comunidad
- Next.js Discord: https://discord.gg/nextjs
- Stack Overflow: Tag `nextjs`
- GitHub Issues: Tu repositorio

---

**¡Estás listo para lanzar! 🚀**

¿Preguntas? Revisa LANDING_PAGE_GUIDE.md y SEO_OPTIMIZATION_GUIDE.md
