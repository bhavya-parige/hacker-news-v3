import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom'; //Simulates React Router in tests
// Sets the initial URL to /
import App from '../App';

it('renders home route',()=>{
    render(<MemoryRouter initialEntries={['/']}><App/></MemoryRouter>);
    expect(screen.getByText(/Hacker News V3/i)).toBeInTheDocument();
});