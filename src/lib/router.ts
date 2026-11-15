import { useState, useEffect, useCallback } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'formacao' }
  | { name: 'video-aula' }
  | { name: 'register'; courseId: string; courseType: 'formacao' | 'video_aula' }
  | { name: 'payment'; courseType: 'formacao' | 'video_aula'; userName: string };

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/');

  if (parts.length === 0 || parts[0] === '' || parts[0] === 'home') {
    return { name: 'home' };
  }

  if (parts[0] === 'formacao') {
    if (parts[1] === 'pagamento' && parts[2]) {
      return { name: 'payment', courseType: 'formacao', userName: decodeURIComponent(parts[2]) };
    }
    if (parts[1] === 'inscrever' && parts[2]) {
      return { name: 'register', courseId: parts[2], courseType: 'formacao' };
    }
    return { name: 'formacao' };
  }

  if (parts[0] === 'video-aula') {
    if (parts[1] === 'pagamento' && parts[2]) {
      return { name: 'payment', courseType: 'video_aula', userName: decodeURIComponent(parts[2]) };
    }
    if (parts[1] === 'inscrever' && parts[2]) {
      return { name: 'register', courseId: parts[2], courseType: 'video_aula' };
    }
    return { name: 'video-aula' };
  }

  return { name: 'home' };
}

function routeToHash(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'formacao':
      return '#/formacao';
    case 'video-aula':
      return '#/video-aula';
    case 'register':
      return `#/${route.courseType === 'formacao' ? 'formacao' : 'video-aula'}/inscrever/${route.courseId}`;
    case 'payment':
      return `#/${route.courseType === 'formacao' ? 'formacao' : 'video-aula'}/pagamento/${encodeURIComponent(route.userName)}`;
  }
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(parseHash());

  useEffect(() => {
    const handler = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = useCallback((r: Route) => {
    window.location.hash = routeToHash(r);
  }, []);

  return { route, navigate };
}
