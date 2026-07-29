import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Scripts are in scripts/ — go up one level to reach the project root
const rootDir = path.resolve(__dirname, '..');

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';
const mvnCmd = isWindows ? 'mvn.cmd' : 'mvn';

console.log('🚀 Starting WorkNear Microservices Ecosystem...\n');

// 1. Python AI Service
const aiProcess = spawn('uvicorn', ['main:app', '--port', '8001', '--reload'], {
  cwd: path.join(rootDir, 'worknear-ai'),
  shell: true,
  stdio: 'inherit',
});
console.log('🤖 AI Service started on http://localhost:8001');

// 2. Spring Boot Backend
const backendProcess = spawn(mvnCmd, ['spring-boot:run'], {
  cwd: path.join(rootDir, 'worknear-backend'),
  shell: true,
  stdio: 'inherit',
});
console.log('⚙️ Spring Boot Backend starting on http://localhost:8080');

// 3. React Frontend
const frontendProcess = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(rootDir, 'worknear-frontend'),
  shell: true,
  stdio: 'inherit',
});
console.log('🌐 React Frontend starting on http://localhost:5173');

process.on('SIGINT', () => {
  console.log('\nStopping all services...');
  aiProcess.kill();
  backendProcess.kill();
  frontendProcess.kill();
  process.exit();
});

