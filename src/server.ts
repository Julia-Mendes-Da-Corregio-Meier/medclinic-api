
import 'reflect-metadata';
import app from './app';
import { env } from './config/env';
import { AppDataSource } from './database/data-source';

const startServer = async () => {
  try {
    await AppDataSource.initialize();

    console.log('Conexão com PostgreSQL estabelecida!');

    const server = app.listen(env.PORT, () => {
      console.log(`MedClinic API iniciada na porta ${env.PORT}`);
      console.log(`Documentação: http://localhost:${env.PORT}/api-docs`);
    });

    const gracefulShutdown = () => {
      console.log('Encerrando servidor MedClinic...');

      server.close(async () => {
        if (AppDataSource.isInitialized) {
          await AppDataSource.destroy();
          console.log('Conexão com PostgreSQL encerrada.');
        }

        process.exit(0);
      });
    };

    process.on('SIGINT', gracefulShutdown);
    process.on('SIGTERM', gracefulShutdown);
  } catch (error) {
    console.error('Erro ao iniciar a aplicação:', error);
    process.exit(1);
  }
};

startServer();

