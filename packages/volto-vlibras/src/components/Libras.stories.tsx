import React from 'react';
import Wrapper from '@plone/volto/storybook';
import {
  AVATARS,
  POSITIONS,
  previewHtml,
  resolveSettings,
  type VLibrasSettings,
} from '@plonegovbr/vlibras';
import Libras from './Libras';

/**
 * The widget reads its settings once per page, so each combination of
 * settings shows in its own page, inside an iframe.
 */
const WidgetPreview = ({
  title,
  ...settings
}: VLibrasSettings & { title: string }) => {
  const html = previewHtml(resolveSettings(settings));
  return (
    <iframe
      key={html}
      title={title}
      srcDoc={html}
      style={{ width: '100%', height: '480px', border: '1px solid #ccc' }}
    />
  );
};

const withWrapper = (Story: React.ComponentType) => (
  <Wrapper anonymous>
    <div style={{ minHeight: '480px', backgroundColor: 'white' }}>
      <p>
        O botão do VLibras aparece à direita da página. Selecione um texto e
        clique nele para ver a tradução em Libras.
      </p>
      <Story />
    </div>
  </Wrapper>
);

const meta = {
  title: 'VLibras/Volto',
  component: Libras,
  decorators: [withWrapper],
};

export default meta;

/** The widget on a content page, with the default settings. */
export const OnAPage = {
  args: { pathname: '/' },
};

/**
 * The widget on an editing screen: it hides. Open this story after
 * "On A Page" to see the button go away.
 */
export const HiddenOnTheEditForm = {
  args: { pathname: '/news/edit' },
};

/** Each setting, in its own page: change them in the controls. */
export const Settings = {
  render: (args: VLibrasSettings) => (
    <WidgetPreview title="VLibras with the chosen settings" {...args} />
  ),
  args: {
    avatar: 'icaro',
    position: 'R',
  },
  argTypes: {
    avatar: { control: 'radio', options: AVATARS },
    position: { control: 'radio', options: POSITIONS },
  },
};

/** The button on the left of the page, with Guga. */
export const OnTheLeftWithGuga = {
  render: () => (
    <WidgetPreview title="VLibras on the left" avatar="guga" position="L" />
  ),
};

/** The button restyled through its CSS custom properties. */
export const RestyledButton = {
  render: () => (
    <WidgetPreview
      title="VLibras with a restyled button"
      buttonStyle={{
        outline: '3px solid #ffcd07',
        focusVisibleOutline: '3px solid #000',
        hoverFilter: 'grayscale(1)',
      }}
    />
  ),
};
