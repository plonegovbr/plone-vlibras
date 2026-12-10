from . import AURORA_PROFILE
from . import DEFAULT_PROFILE
from . import VOLTO_PROFILE
from demo import PACKAGE_NAME

import pytest


class TestSetupInstall:
    @pytest.fixture(autouse=True)
    def _setup(self, portal) -> None:
        self.portal = portal

    def test_demo_installed(self, installer):
        """The demo project is installed."""
        assert installer.is_product_installed(PACKAGE_NAME) is True

    def test_browserlayer(self, browser_layers):
        """The browser layer of the demo is registered."""
        from demo.interfaces import IBrowserLayer

        assert IBrowserLayer in browser_layers

    def test_latest_version(self, profile_last_version):
        """The default profile is at its latest version."""
        assert profile_last_version(DEFAULT_PROFILE) == "1000"

    @pytest.mark.parametrize("profile_id", [VOLTO_PROFILE, AURORA_PROFILE])
    def test_frontend_profile_not_installed(self, setup_tool, profile_id: str):
        """The default profile applies neither frontend profile."""
        assert setup_tool.getLastVersionForProfile(profile_id) == "unknown"
