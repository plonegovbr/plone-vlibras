from . import AURORA_PROFILE
from . import PAGE_ID
from . import PAGE_UID
from . import VOLTO_PROFILE
from plone import api

import pytest


@pytest.mark.portal(profiles=[AURORA_PROFILE])
class TestAuroraProfile:
    @pytest.fixture(autouse=True)
    def _setup(self, portal) -> None:
        self.portal = portal

    def test_latest_version(self, profile_last_version):
        """The aurora profile is applied, at its latest version."""
        assert profile_last_version(AURORA_PROFILE) == "1000"

    def test_plone_volto_aurora(self, setup_tool):
        """The aurora profile configures the site for Plone Aurora."""
        version = setup_tool.getLastVersionForProfile("plone.volto:aurora")
        assert version != "unknown"

    def test_volto_profile_not_installed(self, setup_tool):
        """The aurora profile does not apply the volto profile."""
        assert setup_tool.getLastVersionForProfile(VOLTO_PROFILE) == "unknown"

    def test_page_imported(self):
        """The example page is imported and published."""
        page = self.portal[PAGE_ID]
        assert page.UID() == PAGE_UID
        assert api.content.get_state(page) == "published"

    def test_page_text_in_main_region(self):
        """The page has its text in the main region, as Aurora reads it."""
        main = self.portal[PAGE_ID].blocks["main"]
        assert main["@type"] == "plate"
        kinds = [node["type"] for node in main["value"]]
        assert kinds == ["title", "p", "p", "p"]

    def test_site_root_lists_pages(self):
        """The site root lists the pages, in its main region."""
        main = self.portal.blocks["main"]
        listing = [node for node in main["value"] if node.get("@type") == "listing"]
        assert len(listing) == 1
        assert listing[0]["querystring"]["query"][0]["v"] == ["Document"]
