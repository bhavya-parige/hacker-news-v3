export interface Story {
  id: number;
  title: string;
  by: string;
  score: number;
  time: number;
  url?: string;
  descendants?: number;
}