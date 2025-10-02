import { Router } from 'express';
import { IdeaController } from '../controllers/ideaController';

const router = Router();

router.get('/', IdeaController.getAllIdeas);

router.post('/vote', IdeaController.voteForIdea);

router.get('/vote-stats', IdeaController.getVoteStats);

export default router;


