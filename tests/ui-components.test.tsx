// @vitest-environment happy-dom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Checkbox,
  cn,
  Input,
  Modal,
  Range,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToggleGroup,
  ToggleGroupItem,
} from '@opencv-weblab/ui';

afterEach(cleanup);

describe('@opencv-weblab/ui components', () => {
  it('merges Tailwind classes deterministically with cn()', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('renders Button variants, handles clicks, and respects disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <>
        <Button variant="primary" onClick={onClick}>
          Export
        </Button>
        <Button variant="destructive" disabled onClick={onClick}>
          Delete
        </Button>
      </>,
    );
    await user.click(screen.getByRole('button', { name: 'Export' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    const disabled = screen.getByRole('button', { name: 'Delete' });
    expect(disabled).toBeDisabled();
    await user.click(disabled);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders Input, Checkbox, Switch, and Range with accessible roles', async () => {
    const user = userEvent.setup();
    const onCheck = vi.fn();
    const onSwitch = vi.fn();
    render(
      <>
        <Input aria-label="Node title" defaultValue="Blur" />
        <Checkbox aria-label="Transparency" onChange={onCheck} />
        <Switch aria-label="Enable operation" onChange={onSwitch} />
        <Range label="Kernel size" value={5} min={1} max={31} step={2} onChange={() => {}} />
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Node title' })).toHaveValue('Blur');
    await user.click(screen.getByRole('checkbox', { name: 'Transparency' }));
    expect(onCheck).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole('switch', { name: 'Enable operation' }));
    expect(onSwitch).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('slider', { name: 'Kernel size' })).toHaveAttribute(
      'aria-valuenow',
      '5',
    );
  });

  it('renders Badge, Alert, Tabs, and ToggleGroup', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Badge variant="category-edges">Edges</Badge>
        <Alert variant="warning">
          <AlertTitle>Grayscale required</AlertTitle>
          <AlertDescription>Insert Grayscale before this step.</AlertDescription>
        </Alert>
        <Tabs defaultValue="py">
          <TabsList>
            <TabsTrigger value="py">Python</TabsTrigger>
            <TabsTrigger value="json">JSON</TabsTrigger>
          </TabsList>
          <TabsContent value="py">Python content</TabsContent>
          <TabsContent value="json">JSON content</TabsContent>
        </Tabs>
        <ToggleGroup type="single" defaultValue="split" aria-label="Mode">
          <ToggleGroupItem value="split">Split</ToggleGroupItem>
          <ToggleGroupItem value="wipe">Wipe</ToggleGroupItem>
        </ToggleGroup>
      </>,
    );
    expect(screen.getByText('Edges')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Grayscale required');
    await user.click(screen.getByRole('tab', { name: 'JSON' }));
    expect(screen.getByText('JSON content')).toBeInTheDocument();
  });

  it('renders accessible Modal dialog', () => {
    render(
      <Modal open onOpenChange={() => {}} title="Test modal" description="Modal body">
        <p>Inside dialog</p>
      </Modal>,
    );
    expect(screen.getByRole('dialog', { name: 'Test modal' })).toBeInTheDocument();
    expect(screen.getByText('Inside dialog')).toBeInTheDocument();
  });
});
