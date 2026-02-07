import { JobApplicationPage } from 'JobApplicationPage';
import ReactDOM from 'react-dom/client';

run();

async function run() {
  startReactApp();
}

function startReactApp() {
  const $root = document.getElementById('root');
  if (!$root) {
    throw new Error('missing root element');
  }

  ReactDOM.createRoot($root).render(<JobApplicationPage />);
}
