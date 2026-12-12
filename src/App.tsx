import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import CourseListPage from '@/pages/CourseListPage';
import RegistrationPage from '@/pages/RegistrationPage';
import PaymentPage from '@/pages/PaymentPage';
import ConfigWarning from '@/components/ConfigWarning';
import { isSupabaseConfigured } from '@/lib/supabase';
import { useRouter } from '@/lib/router';

function App() {
  const { route, navigate } = useRouter();

  return (
    <div className="min-h-screen bg-white">
      {!isSupabaseConfigured && <ConfigWarning />}
      <Navbar route={route} navigate={navigate} />

      <main>
        {route.name === 'home' && <HomePage navigate={navigate} />}
        {route.name === 'formacao' && <CourseListPage type="formacao" navigate={navigate} />}
        {route.name === 'video-aula' && <CourseListPage type="video_aula" navigate={navigate} />}
        {route.name === 'register' && (
          <RegistrationPage
            courseId={route.courseId}
            courseType={route.courseType}
            navigate={navigate}
          />
        )}
        {route.name === 'payment' && (
          <PaymentPage
            courseType={route.courseType}
            userName={route.userName}
            navigate={navigate}
          />
        )}
      </main>

      {(route.name === 'home' || route.name === 'formacao' || route.name === 'video-aula') && (
        <Footer navigate={navigate} />
      )}
    </div>
  );
}

export default App;
