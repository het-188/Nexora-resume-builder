import { ResumeProvider } from '@/context/ResumeContext';
import { ToastProvider } from '@/components/ui/Toast';
import { AppRouter } from '@/AppRouter';

function App() {
  return (
    <ToastProvider>
      <ResumeProvider>
        <AppRouter />
      </ResumeProvider>
    </ToastProvider>
  );
}

export default App;
