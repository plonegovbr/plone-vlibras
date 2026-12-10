import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  AVATARS,
  POSITIONS,
  previewHtml,
  resolveSettings,
  type VLibrasSettings,
} from '@plonegovbr/vlibras';
import { expect } from '../../.storybook/test';
import { VLibras } from './VLibras';

/**
 * The widget reads its settings once per page, so each combination of
 * settings shows in its own page, inside an iframe.
 */
function WidgetPreview({
  title,
  ...settings
}: VLibrasSettings & { title: string }) {
  const html = previewHtml(resolveSettings(settings));
  return (
    <iframe
      key={html}
      title={title}
      srcDoc={html}
      style={{ width: '100%', height: '480px', border: '1px solid #ccc' }}
    />
  );
}

/** The options a preview frame gives the widget. */
function frameOptions(canvasElement: HTMLElement): Record<string, unknown> {
  const frame = canvasElement.querySelector('iframe');
  const onload =
    new DOMParser()
      .parseFromString(frame?.srcdoc ?? '', 'text/html')
      .querySelector('script')
      ?.getAttribute('onload') ?? '';
  return JSON.parse(onload.match(/Widget\((.*)\)$/)?.[1] ?? '{}');
}

const meta = {
  title: 'VLibras/Aurora',
  component: VLibras,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div>
        <p>
          O botão do VLibras aparece à direita da página. Selecione um texto e
          clique nele para ver a tradução em Libras.
        </p>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof VLibras>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The widget on a public page, with the default settings. */
export const OnAPage: Story = {
  args: { location: { pathname: '/' } },
};

/**
 * The widget on a screen of the CMS UI: it hides. Open this story after
 * "On A Page" to see the button go away.
 */
export const HiddenInTheCmsUi: Story = {
  args: { location: { pathname: '/@@edit/news' } },
};

type PreviewArgs = Pick<VLibrasSettings, 'avatar' | 'position'>;

/** Each setting, in its own page: change them in the controls. */
export const Settings: StoryObj<PreviewArgs> = {
  render: (args) => (
    <WidgetPreview title="VLibras with the chosen settings" {...args} />
  ),
  args: { avatar: 'icaro', position: 'R' },
  argTypes: {
    avatar: { control: 'radio', options: [...AVATARS] },
    position: { control: 'radio', options: [...POSITIONS] },
  },
  play: async ({ canvasElement, args }) => {
    await expect(frameOptions(canvasElement)).toMatchObject({
      avatar: args.avatar,
      position: args.position,
    });
  },
};

/** The button on the left of the page, with Guga. */
export const OnTheLeftWithGuga: Story = {
  render: () => (
    <WidgetPreview title="VLibras on the left" avatar="guga" position="L" />
  ),
  play: async ({ canvasElement }) => {
    await expect(frameOptions(canvasElement)).toMatchObject({
      avatar: 'guga',
      position: 'L',
    });
  },
};

/** The button restyled through its CSS custom properties. */
export const RestyledButton: Story = {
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
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('iframe');
    await expect(frame?.srcdoc).toContain(
      '--vlibras-btn-hover-filter: grayscale(1);',
    );
  },
};
