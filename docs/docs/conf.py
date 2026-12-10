# Configuration file for the Sphinx documentation builder.
# VLibras for Plone build configuration file

from datetime import datetime
from pathlib import Path


# The version of the repository, read from its version file.
release = (Path(__file__).parents[2] / "version.txt").read_text().strip()
version = release

# -- Project information -----------------------------------------------------

project = "VLibras for Plone"
author = "PloneGov-BR"
trademark_name = "PloneGov-BR"
copyright = str(datetime.now().year)


# -- General configuration ----------------------------------------------------

templates_path = ["_templates"]

extensions = [
    "myst_parser",
    "notfound.extension",
    "sphinx.ext.intersphinx",
    "sphinx.ext.todo",
    "sphinx_copybutton",
    "sphinx_design",
    "sphinx_sitemap",
    "sphinxext.opengraph",
]

# Keep straight quotes and dashes as written.
smartquotes = False

# Options for the linkcheck builder
linkcheck_ignore = [
    # Local and example URLs
    r"http://0.0.0.0",
    r"http://127.0.0.1",
    r"http://localhost",
    r"http://.*\.localhost",
    # File downloads
    r"^/_static/",
    # Pages that require authentication
    r"https://github.com/plonegovbr/plone-vlibras/issues/new",
    # GitHub pages with anchors, which GitHub renders with JavaScript
    r"https://github.com/.*#.*",
    # The Storybook is published with the documentation, at a sibling path
    r"https://plonegovbr.github.io/plone-vlibras/storybook/",
]
linkcheck_anchors = True
linkcheck_timeout = 10
linkcheck_retries = 2

source_suffix = {
    ".md": "markdown",
}

master_doc = "index"

exclude_patterns: list[str] = []


# -- Options for HTML output -------------------------------------------------

html_theme = "plone_sphinx_theme"
html_logo = "_static/plonegovbr.png"
html_favicon = "_static/icon.png"
html_sidebars = {
    "**": [
        "navbar-logo",
        "search-button-field",
        "sbt-sidebar-nav",
    ]
}
html_theme_options = {
    "article_header_start": ["toggle-primary-sidebar"],
    "footer_content_items": [
        "author",
        "copyright",
        "last-updated",
        "extra-footer",
        "icon-links",
    ],
    "icon_links": [
        {
            "name": "GitHub",
            "url": "https://github.com/plonegovbr/plone-vlibras",
            "icon": "fa-brands fa-square-github",
            "type": "fontawesome",
            "attributes": {
                "target": "_blank",
                "rel": "noopener me",
                "class": "nav-link custom-fancy-css",
            },
        },
    ],
    "logo": {
        "text": "VLibras for Plone",
    },
    "navigation_with_keys": True,
    "path_to_docs": "docs/docs",
    "repository_branch": "main",
    "repository_url": "https://github.com/plonegovbr/plone-vlibras",
    "search_bar_text": "Search",
    "show_toc_level": 2,
    "use_edit_page_button": True,
    "use_issues_button": True,
    "use_repository_button": True,
}

html_use_opensearch = "https://plonegovbr.github.io/plone-vlibras"
html_title = f"{project} {release}"
html_use_index = True
html_extra_path = [
    "robots.txt",
]
html_static_path = [
    "_static",
]


# -- Options for sphinx_sitemap -----------------------------------------------

html_baseurl = "https://plonegovbr.github.io/plone-vlibras/"
sitemap_url_scheme = "{link}"
sitemap_filename = "sitemap-custom.xml"


# -- Options for MyST ---------------------------------------------------------

myst_enable_extensions = [
    "attrs_block",
    "attrs_inline",
    "colon_fence",
    "deflist",
    "html_image",
    "linkify",
    "strikethrough",
    "substitution",
]
myst_heading_anchors = 3


# -- Intersphinx configuration ------------------------------------------------

intersphinx_mapping = {
    "plone": ("https://6.docs.plone.org/", None),
}


# -- OpenGraph configuration --------------------------------------------------

ogp_site_url = "https://plonegovbr.github.io/plone-vlibras/"
ogp_description_length = 200
ogp_image = "https://plonegovbr.github.io/plone-vlibras/_static/plonegovbr.png"
ogp_site_name = "VLibras for Plone"
ogp_type = "website"
ogp_custom_meta_tags = [
    '<meta property="og:locale" content="en_US" />',
]


# -- sphinx.ext.todo ----------------------------------------------------------

todo_include_todos = True


# -- sphinx-notfound-page configuration ---------------------------------------

notfound_urls_prefix = "/plone-vlibras/"
notfound_template = "404.html"


# -- Options for HTML help output ---------------------------------------------

htmlhelp_basename = "plone-vlibras-documentation"
