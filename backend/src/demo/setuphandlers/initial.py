from demo import logger
from pathlib import Path
from plone import api
from plone.exportimport import importers
from Products.GenericSetup.tool import SetupTool
from zope.globalrequest import getRequest
from zope.globalrequest import setRequest


AURORA_CONTENT_FOLDER = Path(__file__).parent / "aurora"
VOLTO_CONTENT_FOLDER = Path(__file__).parent / "volto"


def import_content(folder: Path) -> None:
    """Import the example content in a folder into the current site.

    The content importer keeps state on the global request. Outside a
    request, as when the acceptance server applies a profile in its test
    layer, there is none: use the site's own request for the import.

    :param folder: The folder exported by ``plone-exporter``.
    """
    portal = api.portal.get()
    request = getRequest()
    if request is None:
        setRequest(portal.REQUEST)
    try:
        importer = importers.get_importer(portal)
        for line in importer.import_site(folder):
            logger.info(line)
    finally:
        if request is None:
            setRequest(None)


def create_volto_content(portal_setup: SetupTool):
    """Import the example content of the Volto site, in the volto folder."""
    import_content(VOLTO_CONTENT_FOLDER)


def create_aurora_content(portal_setup: SetupTool):
    """Import the example content of the Aurora site, in the aurora folder."""
    import_content(AURORA_CONTENT_FOLDER)
