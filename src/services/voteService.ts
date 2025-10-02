import { pool } from '../config/database';
import { Vote } from '../types';

export class VoteService {
  static readonly MAX_VOTES_PER_IP = 10;

  static async getVotesByIP(ipAddress: string): Promise<Vote[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM votes WHERE ip_address = ?',
      [ipAddress]
    );
    return rows as Vote[];
  }

  static async hasVotedForIdea(ideaId: number, ipAddress: string): Promise<boolean> {
    const [rows] = await pool.execute(
      'SELECT id FROM votes WHERE idea_id = ? AND ip_address = ?',
      [ideaId, ipAddress]
    );
    const votes = rows as Vote[];
    return votes.length > 0;
  }

  static async canVote(ipAddress: string): Promise<{ canVote: boolean; votesUsed: number; votesRemaining: number }> {
    const votes = await this.getVotesByIP(ipAddress);
    const votesUsed = votes.length;
    const votesRemaining = this.MAX_VOTES_PER_IP - votesUsed;
    const canVote = votesUsed < this.MAX_VOTES_PER_IP;

    return { canVote, votesUsed, votesRemaining };
  }

  static async voteForIdea(ideaId: number, ipAddress: string): Promise<void> {
    const connection = await pool.getConnection();
    
    try {
      await connection.beginTransaction();

      const hasVoted = await this.hasVotedForIdea(ideaId, ipAddress);
      if (hasVoted) {
        throw new Error('ALREADY_VOTED');
      }

      const { canVote } = await this.canVote(ipAddress);
      if (!canVote) {
        throw new Error('VOTE_LIMIT_EXCEEDED');
      }

      const [ideaRows] = await connection.execute(
        'SELECT id FROM ideas WHERE id = ?',
        [ideaId]
      );
      const ideas = ideaRows as any[];
      if (ideas.length === 0) {
        throw new Error('IDEA_NOT_FOUND');
      }

      await connection.execute(
        'INSERT INTO votes (idea_id, ip_address) VALUES (?, ?)',
        [ideaId, ipAddress]
      );

      await connection.execute(
        'UPDATE ideas SET votes_count = votes_count + 1 WHERE id = ?',
        [ideaId]
      );

      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async getVoteStats(ipAddress: string): Promise<{ votesUsed: number; votesRemaining: number }> {
    const { votesUsed, votesRemaining } = await this.canVote(ipAddress);
    return { votesUsed, votesRemaining };
  }
}


