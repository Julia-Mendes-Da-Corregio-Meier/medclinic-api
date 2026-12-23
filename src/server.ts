
import 'reflect-metadata';
import app from './app';
import { env } from './config/env';

const server = app.listen(env.PORT, () => {
  console.log(`MedClinic API iniciada na porta ${env.PORT}`);
  console.log(`Documentação: http://localhost:${env.PORT}/api-docs`);
});

const gracefulShutdown = () => {
  console.log('Encerrando servidor MedClinic...');

  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);
