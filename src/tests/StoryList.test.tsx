import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import StoryList from '../components/StoryList';

const virtuosoMock = vi.fn();

vi.mock('react-virtuoso', () => ({
  Virtuoso: (props: any) => {
    virtuosoMock(props);
    return (
      <div data-testid="virtuoso">
        {props.data.map((story: any, index: number) => (
          <div key={story.id}>{props.itemContent(index, story)}</div>
        ))}
      </div>
    );
  },
}));

vi.mock('../components/StoryCard', () => ({
  default: ({ story }: any) => <div data-testid="story-card">{story.title}</div>,
}));

describe('StoryList', () => {
  const stories = [
    { id: 1, title: 'First Story' },
    { id: 2, title: 'Second Story' },
  ];

  it('renders empty message when stories array is empty', () => {
    render(<StoryList stories={[]} loadMore={vi.fn()} />);
    expect(screen.getByText(/No stories found/i)).toBeInTheDocument();
  });

  it('renders Virtuoso when stories exist', () => {
    render(<StoryList stories={stories as any} loadMore={vi.fn()} />);
    expect(screen.getByTestId('virtuoso')).toBeInTheDocument();
    expect(screen.getAllByTestId('story-card')).toHaveLength(2);
  });

  it('renders story titles through StoryCard', () => {
    render(<StoryList stories={stories as any} loadMore={vi.fn()} />);
    expect(screen.getByText('First Story')).toBeInTheDocument();
    expect(screen.getByText('Second Story')).toBeInTheDocument();
  });
});