import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Segmented, Switch } from './Controls';
import { ErrorState } from './States';

describe('Segmented', () => {
  it('marks the active option and calls onChange', () => {
    const onChange = vi.fn();
    render(
      <Segmented
        label="Temperature unit"
        value="c"
        onChange={onChange}
        options={[
          { value: 'c', label: '°C' },
          { value: 'f', label: '°F' },
        ]}
      />,
    );
    expect(screen.getByRole('radio', { name: '°C' })).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(screen.getByRole('radio', { name: '°F' }));
    expect(onChange).toHaveBeenCalledWith('f');
  });
});

describe('Switch', () => {
  it('reports the new state on click', () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="Animations" />);
    const toggle = screen.getByRole('switch', { name: 'Animations' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(toggle);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe('ErrorState', () => {
  it('shows the message and calls retry', () => {
    const onRetry = vi.fn();
    render(<ErrorState message="Network unavailable" onRetry={onRetry} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Network unavailable');
    fireEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(onRetry).toHaveBeenCalled();
  });
});
