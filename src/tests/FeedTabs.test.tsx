import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import FeedTabs from '../components/FeedTabs';

it('renders tabs',()=>{
    render(<MemoryRouter><FeedTabs/></MemoryRouter>);
    expect(screen.getByText('Latest')).toBeInTheDocument();
    expect(screen.getByText('Jobs')).toBeInTheDocument();
});