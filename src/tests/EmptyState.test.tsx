import { render, screen } from '@testing-library/react';
import EmptyState from '../components/EmptyState';

it('shows feed message',()=>{
    render(<EmptyState feed='topstories'/>);
    expect(screen.getByText(/No top stories found/i)).toBeInTheDocument();
});