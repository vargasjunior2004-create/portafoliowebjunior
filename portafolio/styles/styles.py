from enum import Enum
import reflex as rx

MAX_WIDTH = "1184px"
IMAGE_HEIGHT = "200px"


class EmSize(Enum):
    DEFAULT = "1em"  # 16px
    MEDIUM = "2em"
    BIG = "4em"


class Size(Enum):
    ZERO = "0"
    SMALL = "2"  # 8px
    DEFAULT = "4"  # 16px/1em
    MEDIUM = "6"  # 32px
    BIG = "8"  # 48px


COLORS = {
    "background": "#09080F",
    "surface": "#171321",
    "accent": "#7838D8",
    "text": "#FFFFFF",
    "muted": "#B7AEC7",
    "border": "rgba(183, 174, 199, 0.14)",
}

STYLESHEETS = [
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@600;700&display=swap",
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css",
    "/portfolio.css",
]

BASE_STYLE = {
    "html": {"scrollBehavior": "smooth", "background": COLORS["background"]},
    "body": {
        "margin": "0",
        "background": COLORS["background"],
        "color": COLORS["text"],
        "fontFamily": "Inter, sans-serif",
    },
    "*": {"boxSizing": "border-box"},
    "a": {"color": "inherit", "textDecoration": "none"},
    rx.button: {"cursor": "pointer", "fontFamily": "Inter, sans-serif"},
}
