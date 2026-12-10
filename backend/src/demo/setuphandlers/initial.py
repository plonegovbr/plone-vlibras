from demo import logger
from pathlib import Path
from plone import api
from plone.exportimport import importers
from Products.GenericSetup.tool import SetupTool


VOLTO_CONTENT_FOLDER = Path(__file__).parent / "volto"


def create_volto_content(portal_setup: SetupTool):
    """Import the example content of the Volto site, in the volto folder."""
    portal = api.portal.get()
    importer = importers.get_importer(portal)
    for line in importer.import_site(VOLTO_CONTENT_FOLDER):
        logger.info(line)
