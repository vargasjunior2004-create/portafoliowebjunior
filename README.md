# Portafolio web - Junior Marcelo Villarroel Vargas

Portafolio profesional desarrollado con Python y Reflex. Presenta el perfil,
la experiencia técnica en telecomunicaciones, los proyectos GEO VISTA y GO
VISTA, el stack tecnológico y la formación de Junior Marcelo Villarroel
Vargas.

## Características

- Diseño oscuro premium con identidad púrpura.
- Composición editorial basada en Bento Grid.
- Hero multimedia abstracto sin fotografías personales.
- Navegación sticky y menú móvil funcional.
- Secciones de perfil, experiencia, proyectos, tecnologías, formación y contacto.
- Interacciones accesibles con estados hover, active y focus visible.
- Metadatos SEO y soporte para `prefers-reduced-motion`.
- Contenido centralizado en `assets/data/data.json`.

## Tecnologías

- Python
- Reflex
- HTML y CSS
- Devicon y Lucide Icons

## Ejecución local

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m reflex run
```

La aplicación estará disponible normalmente en `http://localhost:3000`.

## Exportación de producción

```powershell
python -m reflex export --frontend-only
```

## Personalización

El contenido visible se administra desde
[`assets/data/data.json`](assets/data/data.json). Los estilos generales están
en [`portafolio/styles/styles.py`](portafolio/styles/styles.py) y los estilos
CSS adicionales en [`assets/portfolio.css`](assets/portfolio.css).

## Contacto

- GitHub: https://github.com/vargasjunior2004-create
- LinkedIn: https://www.linkedin.com/in/junior-vargas-904510445/
- Correo: vargasjuniormarcelo2004@gmail.com

Ubicación: Cobija, Pando, Bolivia.
