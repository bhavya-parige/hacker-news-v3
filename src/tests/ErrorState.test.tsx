import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorState from '../components/ErrorState';

it('retries', async()=>{
    const fn=vi.fn();
    render(<ErrorState onRetry={fn}/>);
    await userEvent.click(screen.getByRole('button',{name:/retry/i}));
    expect(fn).toHaveBeenCalled();
});