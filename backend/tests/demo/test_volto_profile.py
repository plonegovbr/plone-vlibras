from . import PAGE_ID
from . import PAGE_UID
from . import VOLTO_PROFILE
from plone import api

import pytest


@pytest.mark.portal(profiles=[VOLTO_PROFILE])
class TestVoltoProfile:
    @pytest.fixture(autouse=True)
    def _setup(self, portal) -> None:
        self.portal = portal

    def test_latest_version(self, profile_last_version):
        """The volto profile is applied, at its latest version."""
        assert profile_last_version(VOLTO_PROFILE) == "1000"

    def test_page_imported(self):
        """The example page is imported and published."""
        page = self.portal[PAGE_ID]
        assert page.portal_type == "Document"
        assert page.UID() == PAGE_UID
        assert api.content.get_state(page) == "published"

    def test_page_has_text(self):
        """The example page has blocks, in the order of its layout."""
        page = self.portal[PAGE_ID]
        items = page.blocks_layout["items"]
        assert len(items) >= 2
        assert {page.blocks[i]["@type"] for i in items} >= {"title", "slate"}

    def test_site_root_links_page(self):
        """The site root has a teaser that points at the example page."""
        blocks = self.portal.blocks
        teasers = [b for b in blocks.values() if b["@type"] == "teaser"]
        assert len(teasers) == 1
        assert teasers[0]["href"][0]["@id"] == f"resolveuid/{PAGE_UID}"
