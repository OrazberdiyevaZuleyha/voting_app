import { pool } from '../config/database';
import { Idea } from '../types';

export class IdeaService {
  static async getAllIdeas(): Promise<Idea[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM ideas ORDER BY votes_count DESC, created_at ASC'
    );
    return rows as Idea[];
  }

  static async getIdeaById(id: number): Promise<Idea | null> {
    const [rows] = await pool.execute(
      'SELECT * FROM ideas WHERE id = ?',
      [id]
    );
    const ideas = rows as Idea[];
    return ideas.length > 0 ? ideas[0] : null;
  }

  static async createIdea(title: string, description: string): Promise<Idea> {
    const [result] = await pool.execute(
      'INSERT INTO ideas (title, description) VALUES (?, ?)',
      [title, description]
    );
    
    const insertResult = result as any;
    const newIdea = await this.getIdeaById(insertResult.insertId);
    return newIdea!;
  }
}


