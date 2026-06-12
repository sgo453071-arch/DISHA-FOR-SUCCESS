import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        features: resolve(__dirname, 'features.html'),
        chatbot: resolve(__dirname, 'chatbot.html'),
        paths: resolve(__dirname, 'paths.html'),
        quiz: resolve(__dirname, 'quiz.html'),
        summarizer: resolve(__dirname, 'summarizer.html'),
        flashcards: resolve(__dirname, 'flashcards.html'),
        collaboration: resolve(__dirname, 'collaboration.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
});
