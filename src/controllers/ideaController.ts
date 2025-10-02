import { Request, Response } from 'express';
import { IdeaService } from '../services/ideaService';
import { VoteService } from '../services/voteService';
import { getClientIP } from '../utils/ipUtils';
import { ApiResponse } from '../types';

export class IdeaController {
  static async getAllIdeas(req: Request, res: Response): Promise<void> {
    try {
      const ideas = await IdeaService.getAllIdeas();
      const ipAddress = getClientIP(req);
      const voteStats = await VoteService.getVoteStats(ipAddress);

      const response: ApiResponse = {
        success: true,
        data: {
          ideas,
          voteStats
        }
      };

      res.json(response);
    } catch (error) {
      console.error('Error getting ideas:', error);
      const response: ApiResponse = {
        success: false,
        error: 'Failed to fetch ideas'
      };
      res.status(500).json(response);
    }
  }

  static async voteForIdea(req: Request, res: Response): Promise<void> {
    try {
      const { ideaId } = req.body;
      const ipAddress = getClientIP(req);

      if (!ideaId || typeof ideaId !== 'number') {
        const response: ApiResponse = {
          success: false,
          error: 'Invalid idea ID'
        };
        res.status(400).json(response);
        return;
      }

      await VoteService.voteForIdea(ideaId, ipAddress);
      
      const response: ApiResponse = {
        success: true,
        message: 'Vote recorded successfully'
      };
      res.json(response);
    } catch (error: any) {
      console.error('Error voting for idea:', error);
      
      let statusCode = 500;
      let errorMessage = 'Failed to vote for idea';

      if (error.message === 'ALREADY_VOTED') {
        statusCode = 409;
        errorMessage = 'You have already voted for this idea';
      } else if (error.message === 'VOTE_LIMIT_EXCEEDED') {
        statusCode = 409;
        errorMessage = 'You have reached the maximum number of votes (10)';
      } else if (error.message === 'IDEA_NOT_FOUND') {
        statusCode = 404;
        errorMessage = 'Idea not found';
      }

      const response: ApiResponse = {
        success: false,
        error: errorMessage
      };
      res.status(statusCode).json(response);
    }
  }

  static async getVoteStats(req: Request, res: Response): Promise<void> {
    try {
      const ipAddress = getClientIP(req);
      const voteStats = await VoteService.getVoteStats(ipAddress);

      const response: ApiResponse = {
        success: true,
        data: voteStats
      };

      res.json(response);
    } catch (error) {
      console.error('Error getting vote stats:', error);
      const response: ApiResponse = {
        success: false,
        error: 'Failed to get vote statistics'
      };
      res.status(500).json(response);
    }
  }
}


