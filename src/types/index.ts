export interface Idea {
  id: number;
  title: string;
  description: string;
  votes_count: number;
  created_at: string;
  updated_at: string;
}

export interface Vote {
  id: number;
  idea_id: number;
  ip_address: string;
  created_at: string;
}

export interface VoteRequest {
  ideaId: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}


