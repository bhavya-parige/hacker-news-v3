import { render, screen } from '@testing-library/react'; // mounts React component in test DOM, global query API
import FeedPage from '../pages/FeedPage';

vi.mock('../hooks/useStories',()=>({
    useStories:()=>({
        stories:[{id:1,title:'React News',by:'a',score:1,time:1}],
        loading:false,
        error:'',
        reload:vi.fn(),
        loadMore:vi.fn()
    })
}));

vi.mock('../components/StoryList',()=>({
    default:({stories}:{stories:Array<{id:number;title:string;by:string;score:number;time:number}>})=>
    <div>{stories[0].title}</div>
}));

it('renders search and stories',()=>{
    render(<FeedPage feed='newstories'/>);
    expect(screen.getByPlaceholderText(/search stories/i)).toBeInTheDocument();
    expect(screen.getByText('React News')).toBeInTheDocument();
});