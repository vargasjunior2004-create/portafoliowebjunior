import reflex as rx

from portafolio import data
from portafolio.styles.styles import BASE_STYLE, COLORS, MAX_WIDTH, STYLESHEETS

DATA = data.data


class PortfolioState(rx.State):
    menu_open: bool = False

    def toggle_menu(self):
        self.menu_open = not self.menu_open

    def close_menu(self):
        self.menu_open = False


def section_heading(label: str, title: str) -> rx.Component:
    return rx.vstack(
        rx.text(label.upper(), size="2", weight="medium", color=COLORS["accent"]),
        rx.heading(title, size="7", font_family="Sora, sans-serif"),
        spacing="2",
        align_items="start",
    )


def navbar() -> rx.Component:
    links = [
        ("Inicio", "#inicio"),
        ("Sobre mí", "#sobre-mi"),
        ("Experiencia", "#experiencia"),
        ("Proyectos", "#proyectos"),
        ("Tecnologías", "#tecnologias"),
        ("Contacto", "#contacto"),
    ]
    return rx.vstack(
        rx.hstack(
            rx.link(
                rx.text("JV", weight="bold", font_family="Sora, sans-serif", font_size="20px"),
                href="#inicio",
                aria_label="Ir al inicio",
            ),
            rx.hstack(
                *[rx.link(label, href=href, class_name="nav-link") for label, href in links],
                spacing="5",
                class_name="desktop-nav",
            ),
            rx.button(
                rx.icon(tag="menu"),
                on_click=PortfolioState.toggle_menu,
                variant="ghost",
                color=COLORS["text"],
                class_name="mobile-menu-button",
                aria_label="Abrir navegacion",
            ),
            justify="between",
            align="center",
            width="100%",
            max_width=MAX_WIDTH,
            height="72px",
            padding_x="32px",
        ),
        rx.cond(
            PortfolioState.menu_open,
            rx.vstack(
                *[
                    rx.link(
                        label,
                        href=href,
                        on_click=PortfolioState.close_menu,
                        width="100%",
                        padding="12px",
                        class_name="nav-link",
                    )
                    for label, href in links
                ],
                spacing="1",
                width="100%",
                padding_x="16px",
                padding_bottom="16px",
                class_name="mobile-nav",
            ),
        ),
        position="sticky",
        top="0",
        z_index="50",
        width="100%",
        background="rgba(9, 8, 15, 0.94)",
        border_bottom=f"1px solid {COLORS['border']}",
        backdrop_filter="blur(16px)",
    )


def hero() -> rx.Component:
    return rx.grid(
        rx.vstack(
            rx.text(
                "DESARROLLO DE SOFTWARE",
                size="2",
                weight="medium",
                color=COLORS["muted"],
                letter_spacing="0.12em",
            ),
            rx.heading(
                "Desarrollo soluciones digitales para problemas reales.",
                size="9",
                line_height="1.04",
                font_family="Sora, sans-serif",
                max_width="760px",
            ),
            rx.text(
                "Estudiante de Sistemas Informáticos con experiencia técnica en telecomunicaciones.",
                size="5",
                color=COLORS["muted"],
                max_width="600px",
            ),
            rx.link(
                rx.button(
                    "Explorar proyectos",
                    rx.icon(tag="arrow-down-right"),
                    background=COLORS["accent"],
                    color=COLORS["text"],
                    height="48px",
                    padding_x="24px",
                    border_radius="12px",
                    class_name="primary-button",
                ),
                href="#proyectos",
            ),
            spacing="6",
            align_items="start",
            grid_column="span 7",
            class_name="hero-copy",
        ),
        rx.box(
            rx.box(
                rx.box(class_name="orb orb-one"),
                rx.box(class_name="orb orb-two"),
                rx.box(class_name="grid-lines"),
                rx.text(
                    "SOFTWARE",
                    color=COLORS["text"],
                    font_family="Sora, sans-serif",
                    font_weight="700",
                    letter_spacing="0.24em",
                ),
                width="100%",
                height="440px",
                position="relative",
                display="flex",
                align_items="center",
                justify="center",
                overflow="hidden",
                border=f"1px solid {COLORS['border']}",
                border_radius="24px",
                background=COLORS["surface"],
            ),
            grid_column="span 5",
            class_name="hero-media",
        ),
        columns="12",
        spacing="6",
        width="100%",
        align_items="center",
        padding_y="96px",
    )


def about() -> rx.Component:
    cards = [
        ("graduation-cap", "Formación", "Técnico Superior en Sistemas Informáticos en formación e INCOS PANDO."),
        ("network", "Experiencia técnica", "FTTH/GPON, soporte técnico y operaciones de telecomunicaciones."),
        ("code-2", "Intereses", "Aplicaciones empresariales, automatización, arquitectura y full stack."),
        ("map-pin", "Ubicación", "Cobija, Pando, Bolivia."),
    ]
    return rx.vstack(
        section_heading("Perfil", "Construyendo soluciones desde la experiencia técnica"),
        rx.grid(
            rx.box(
                rx.text(DATA.about, size="4", line_height="1.8", color=COLORS["muted"]),
                grid_column="span 6",
                padding="32px",
                border_radius="24px",
                border=f"1px solid {COLORS['border']}",
                background=COLORS["surface"],
                class_name="bento-card",
            ),
            rx.grid(
                *[
                    rx.vstack(
                        rx.icon(tag=icon, size=20, color=COLORS["accent"]),
                        rx.text(title, weight="bold"),
                        rx.text(description, size="2", color=COLORS["muted"], line_height="1.6"),
                        spacing="3",
                        align_items="start",
                        padding="24px",
                        min_height="168px",
                        border_radius="16px",
                        border=f"1px solid {COLORS['border']}",
                        background=COLORS["surface"],
                        class_name="bento-card",
                    )
                    for icon, title, description in cards
                ],
                columns="2",
                spacing="4",
                grid_column="span 6",
            ),
            columns="12",
            spacing="4",
            width="100%",
        ),
        spacing="6",
        width="100%",
    )


def experience() -> rx.Component:
    items = [
        ("network", "Redes FTTH/GPON", "Entorno técnico de telecomunicaciones y servicios por fibra óptica."),
        ("headphones", "Soporte técnico", "Atención, diagnóstico y resolución de incidencias técnicas."),
        ("settings-2", "Operaciones", "Procesos técnicos y coordinación de actividades operativas."),
        ("workflow", "Procesos comerciales", "Organización de flujos técnicos y comerciales."),
    ]
    return rx.vstack(
        section_heading("Trayectoria", "Experiencia técnica aplicada"),
        rx.grid(
            *[
                rx.vstack(
                    rx.icon(tag=icon, size=22, color=COLORS["accent"]),
                    rx.heading(title, size="5", font_family="Sora, sans-serif"),
                    rx.text(description, color=COLORS["muted"], line_height="1.7"),
                    spacing="4",
                    align_items="start",
                    padding="24px",
                    min_height="208px",
                    border_radius="16px",
                    border=f"1px solid {COLORS['border']}",
                    background=COLORS["surface"],
                    class_name="bento-card",
                )
                for icon, title, description in items
            ],
            columns="4",
            spacing="4",
            width="100%",
        ),
        spacing="6",
        width="100%",
    )


def project_card(project) -> rx.Component:
    return rx.box(
        rx.vstack(
            rx.icon(tag=project.icon, size=36, color=COLORS["accent"]),
            rx.text(
                project.title,
                font_family="Sora, sans-serif",
                font_weight="700",
                font_size="28px",
            ),
            rx.text(
                "Geolocalización y gestión" if project.title == "GEO VISTA" else "Gestión operativa",
                color=COLORS["muted"],
                size="2",
            ),
            spacing="4",
            align_items="start",
            justify="center",
            height="220px",
            padding="32px",
            background=COLORS["surface"],
            border_radius="16px",
            border=f"1px solid {COLORS['border']}",
        ),
        rx.vstack(
            rx.text(project.subtitle, color=COLORS["accent"], weight="medium"),
            rx.heading(project.title, size="6", font_family="Sora, sans-serif"),
            rx.text(project.description, color=COLORS["muted"], line_height="1.7"),
            rx.cond(
                project.url != "" or project.github != "",
                rx.hstack(
                    rx.cond(
                        project.url != "",
                        rx.link("Ver demostración", href=project.url, is_external=True, class_name="text-link"),
                    ),
                    rx.cond(
                        project.github != "",
                        rx.link("Repositorio", href=project.github, is_external=True, class_name="text-link"),
                    ),
                    spacing="4",
                ),
            ),
            spacing="4",
            align_items="start",
            padding="24px",
        ),
        grid_column="span 6",
        border_radius="24px",
        border=f"1px solid {COLORS['border']}",
        background=COLORS["surface"],
        overflow="hidden",
        class_name="project-card",
    )


def projects() -> rx.Component:
    return rx.vstack(
        section_heading("Trabajo seleccionado", "Proyectos principales"),
        rx.grid(
            *[project_card(project) for project in DATA.projects],
            columns="2",
            spacing="4",
            width="100%",
        ),
        spacing="6",
        width="100%",
    )


def technologies() -> rx.Component:
    groups = [
        ("Frontend", DATA.technologies[0:6]),
        ("Backend y datos", DATA.technologies[6:11]),
        ("Herramientas e infraestructura", DATA.technologies[11:17]),
    ]
    return rx.vstack(
        section_heading("Stack", "Tecnologías"),
        rx.grid(
            *[
                rx.vstack(
                    rx.text(title, weight="bold"),
                    rx.flex(
                        *[
                            rx.hstack(
                                rx.box(class_name=technology.icon, font_size="24px"),
                                rx.text(technology.name, size="2"),
                                spacing="3",
                                align="center",
                                padding="12px",
                                min_width="160px",
                                border_radius="12px",
                                background=COLORS["surface"],
                                border=f"1px solid {COLORS['border']}",
                            )
                            for technology in technologies
                        ],
                        wrap="wrap",
                        spacing="3",
                    ),
                    spacing="4",
                    align_items="start",
                    padding="24px",
                    border_radius="16px",
                    border=f"1px solid {COLORS['border']}",
                    background=COLORS["surface"],
                    class_name="bento-card",
                )
                for title, technologies in groups
            ],
            columns="3",
            spacing="4",
            width="100%",
        ),
        spacing="6",
        width="100%",
    )


def training() -> rx.Component:
    return rx.vstack(
        section_heading("Aprendizaje", "Formación"),
        rx.grid(
            *[
                rx.vstack(
                    rx.hstack(
                        rx.icon(tag=item.icon, size=22, color=COLORS["accent"]),
                        rx.badge(item.date, color_scheme="purple", variant="soft"),
                        justify="between",
                        width="100%",
                    ),
                    rx.heading(item.title, size="5", font_family="Sora, sans-serif"),
                    rx.text(item.subtitle, color=COLORS["accent"], weight="medium"),
                    rx.text(item.description, color=COLORS["muted"], line_height="1.7"),
                    spacing="4",
                    align_items="start",
                    padding="24px",
                    min_height="240px",
                    border_radius="16px",
                    border=f"1px solid {COLORS['border']}",
                    background=COLORS["surface"],
                    class_name="bento-card",
                )
                for item in DATA.training
            ],
            columns="2",
            spacing="4",
            width="100%",
        ),
        spacing="6",
        width="100%",
    )


def contact() -> rx.Component:
    links = []
    if DATA.media.github:
        links.append(("github", "GitHub", DATA.media.github))
    if DATA.media.likedin:
        links.append(("linkedin", "LinkedIn", DATA.media.likedin))
    if DATA.media.email:
        links.append(("mail", "Correo electrónico", "mailto:" + DATA.media.email))

    return rx.vstack(
        rx.vstack(
            rx.text("Contacto", size="2", weight="medium", color=COLORS["accent"]),
            rx.heading(
                "Construyamos soluciones útiles.",
                size="8",
                text_align="center",
                font_family="Sora, sans-serif",
            ),
            rx.text(
                "Disponible para conversar sobre desarrollo de software, automatización y proyectos tecnológicos.",
                color=COLORS["muted"],
                text_align="center",
                max_width="560px",
            ),
            rx.cond(
                len(links) > 0,
                rx.hstack(
                    *[
                        rx.link(
                            rx.button(
                                rx.icon(tag=icon),
                                label,
                                variant="outline",
                                height="48px",
                                border_color=COLORS["border"],
                                color=COLORS["text"],
                                class_name="secondary-button",
                            ),
                            href=url,
                            is_external=url.startswith("http"),
                        )
                        for icon, label, url in links
                    ],
                    spacing="3",
                    wrap="wrap",
                    justify="center",
                ),
            ),
            spacing="5",
            align_items="center",
            width="100%",
        ),
        rx.hstack(
            rx.text(DATA.name, weight="medium"),
            rx.text(DATA.location, color=COLORS["muted"], size="2"),
            justify="between",
            width="100%",
            padding_top="48px",
        ),
        width="100%",
        padding="64px",
        border_radius="24px",
        border=f"1px solid {COLORS['border']}",
        background=COLORS["surface"],
    )


def index() -> rx.Component:
    return rx.box(
        navbar(),
        rx.box(
            rx.box(hero(), id="inicio"),
            rx.box(about(), id="sobre-mi", padding_y="48px"),
            rx.box(experience(), id="experiencia", padding_y="48px"),
            rx.box(projects(), id="proyectos", padding_y="48px"),
            rx.box(technologies(), id="tecnologias", padding_y="48px"),
            rx.box(training(), padding_y="48px"),
            rx.box(contact(), id="contacto", padding_y="48px"),
            max_width=MAX_WIDTH,
            margin="0 auto",
            padding_x="32px",
        ),
        width="100%",
        min_height="100vh",
        background=COLORS["background"],
    )


app = rx.App(
    stylesheets=STYLESHEETS,
    style=BASE_STYLE,
    theme=rx.theme(
        appearance="dark",
        accent_color="purple",
        radius="large",
    ),
)

app.add_page(
    index,
    title=DATA.title,
    description=DATA.description,
    meta=[
        {"name": "og:title", "content": DATA.title},
        {"name": "og:description", "content": DATA.description},
        {"name": "viewport", "content": "width=device-width, initial-scale=1"},
    ],
)
