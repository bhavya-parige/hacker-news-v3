import { render, screen } from '@testing-library/react';
import Loader from '../components/Loader';

it('shows loading text',()=>{
    render(<Loader feed='newstories'/>);
    expect(screen.getByText(/Loading latest stories/i)).toBeInTheDocument();
});