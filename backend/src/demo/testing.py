from OFS.Application import AppInitializer
from plone.app.contenttypes.testing import PLONE_APP_CONTENTTYPES_FIXTURE
from plone.app.robotframework.testing import REMOTE_LIBRARY_BUNDLE_FIXTURE
from plone.app.testing import applyProfile
from plone.app.testing import FunctionalTesting
from plone.app.testing import IntegrationTesting
from plone.app.testing import PloneSandboxLayer
from plone.testing.zope import WSGI_SERVER_FIXTURE

import demo


class Layer(PloneSandboxLayer):
    defaultBases = (PLONE_APP_CONTENTTYPES_FIXTURE,)

    def setUpZope(self, app, configurationContext):
        # Load any other ZCML that is required for your tests.
        # The z3c.autoinclude feature is disabled in the Plone fixture base
        # layer.
        import plone.restapi

        self.loadZCML(package=plone.restapi)
        self.loadZCML(package=demo)

    def setUpPloneSite(self, portal):
        # The sites are created with the `volto` distribution, which installs
        # plone.volto: pages have blocks.
        applyProfile(portal, "plone.volto:default")
        applyProfile(portal, "demo:default")


FIXTURE = Layer()

INTEGRATION_TESTING = IntegrationTesting(
    bases=(FIXTURE,),
    name="DemoLayer:IntegrationTesting",
)


FUNCTIONAL_TESTING = FunctionalTesting(
    bases=(FIXTURE, WSGI_SERVER_FIXTURE),
    name="DemoLayer:FunctionalTesting",
)


class AcceptanceLayer(PloneSandboxLayer):
    """Site used by the acceptance tests of the frontends.

    It is the site of the Volto app, with its example content. The frontend
    runs in seamless mode, as in production, so the test Zope needs a virtual
    host monster.
    """

    defaultBases = (FIXTURE,)

    def setUpZope(self, app, configurationContext):
        """Add the virtual host monster that the frontend proxy relies on.

        :param app: The Zope application root.
        :param configurationContext: The ZCML configuration context.
        """
        AppInitializer(app).install_virtual_hosting()

    def setUpPloneSite(self, portal):
        """Apply the volto profile of the demo: its example content.

        :param portal: The Plone site.
        """
        applyProfile(portal, "demo:volto")


ACCEPTANCE_FIXTURE = AcceptanceLayer()


class AuroraAcceptanceLayer(AcceptanceLayer):
    """Site used by the acceptance tests of the Plone Aurora app.

    It is the site of the Aurora app, with its example content.
    """

    def setUpPloneSite(self, portal):
        """Apply the aurora profile of the demo: its example content.

        :param portal: The Plone site.
        """
        applyProfile(portal, "demo:aurora")


AURORA_ACCEPTANCE_FIXTURE = AuroraAcceptanceLayer()

# Not listed in the pytest fixtures (tests/conftest.py): only the robot server
# loads it, and its content must not reach the other tests.
ACCEPTANCE_TESTING = FunctionalTesting(
    bases=(
        ACCEPTANCE_FIXTURE,
        REMOTE_LIBRARY_BUNDLE_FIXTURE,
        WSGI_SERVER_FIXTURE,
    ),
    name="DemoLayer:AcceptanceTesting",
)

AURORA_ACCEPTANCE_TESTING = FunctionalTesting(
    bases=(
        AURORA_ACCEPTANCE_FIXTURE,
        REMOTE_LIBRARY_BUNDLE_FIXTURE,
        WSGI_SERVER_FIXTURE,
    ),
    name="DemoLayer:AuroraAcceptanceTesting",
)
