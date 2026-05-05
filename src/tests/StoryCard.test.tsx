import { render, screen } from '@testing-library/react';
import StoryCard from '../components/StoryCard';

vi.mock('../utils/formatTime',()=>({formatTime:()=> '1 hour ago'}));

it('renders story data',()=>{
    render(<StoryCard story={{id:1,title:'Hello',by:'me',score:10,time:1,descendants:2,url:'https://a.com'}}/>);
    expect(screen.getByText('Hello')).toBeInTheDocument();expect(screen.getByText(/10 points/)).toBeInTheDocument();
    expect(screen.getByText(/1 hour ago/)).toBeInTheDocument();
});