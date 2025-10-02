import { initializeDatabase } from './config/database';
import { IdeaService } from './services/ideaService';

const sampleIdeas = [
  {
    title: 'Улучшение пользовательского интерфейса',
    description: 'Переработать дизайн главной страницы для более интуитивного пользовательского опыта'
  },
  {
    title: 'Мобильное приложение',
    description: 'Разработать нативное мобильное приложение для iOS и Android'
  },
  {
    title: 'Система уведомлений',
    description: 'Добавить push-уведомления и email-рассылку для важных событий'
  },
  {
    title: 'Интеграция с социальными сетями',
    description: 'Возможность авторизации через Google, Facebook, Twitter'
  },
  {
    title: 'Темная тема',
    description: 'Добавить переключатель между светлой и темной темой'
  },
  {
    title: 'Расширенная аналитика',
    description: 'Детальная статистика использования и поведенческая аналитика'
  },
  {
    title: 'API для разработчиков',
    description: 'Открыть REST API для сторонних разработчиков'
  },
  {
    title: 'Многоязычность',
    description: 'Поддержка нескольких языков интерфейса'
  },
  {
    title: 'Система комментариев',
    description: 'Возможность комментировать и обсуждать контент'
  },
  {
    title: 'Персонализация',
    description: 'Настраиваемые дашборды и персонализированные рекомендации'
  },
  {
    title: 'Офлайн режим',
    description: 'Возможность работы без подключения к интернету'
  },
  {
    title: 'Голосовое управление',
    description: 'Интеграция с голосовыми помощниками и управление голосом'
  }
];

const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');
    
    await initializeDatabase();

    const { pool } = await import('./config/database');
    await pool.execute('DELETE FROM votes');
    await pool.execute('DELETE FROM ideas');

    for (const idea of sampleIdeas) {
      await IdeaService.createIdea(idea.title, idea.description);
      console.log(`Created idea: ${idea.title}`);
    }
    
    console.log(`Successfully seeded database with ${sampleIdeas.length} ideas`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();


