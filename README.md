# Mi portafolio

Portafolio personal hecho con Astro, React, TypeScript, Tailwind CSS y GSAP.

## Desarrollo local

```sh
npm install
npm run dev
```

## Contacto y WhatsApp

Los datos de contacto viven en un solo archivo: `src/data/site.ts`.

```ts
export const site = {
  email: 'vargasjunior2004@gmail.com',
  whatsappNumber: '59175534324', // código de país + número, sin + ni espacios
  whatsappDisplay: '+591 755 34324',
  whatsappMessage: 'Hola Junior, vi tu portafolio y quiero contactarte.',
}
```

El enlace de WhatsApp se genera solo (`whatsappUrl`) y se usa en la barra de navegación, en el botón principal del pie de página y en las redes del footer. Al hacer clic se abre WhatsApp con el mensaje ya escrito.

## Animaciones con GSAP

GSAP se instala desde npm (`gsap@^3.15.1`). Las animaciones están en `src/scripts/animations.ts`:

- entrada del hero y del menú,
- revelado por scroll con `ScrollTrigger`,
- títulos animados palabra por palabra con `SplitText`,
- inclinación suave de las tarjetas y efecto magnético del botón de WhatsApp,
- parallax del video y microanimaciones ambientales.

Si el usuario tiene activado "reducir movimiento", las animaciones se desactivan y el contenido se muestra directamente.

## Despliegue en Vercel

Importa el repositorio en Vercel. Vercel detecta Astro y configura automáticamente la compilación estática.
