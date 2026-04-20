import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
it('renders home route',()=>{render(<MemoryRouter initialEntries={['/']}><App/></MemoryRouter>);expect(screen.getByText(/Hacker News V3/i)).toBeInTheDocument();});