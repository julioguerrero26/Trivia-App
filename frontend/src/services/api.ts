import { AuthResponse, Category, Lesson, Quiz, SubmitQuizPayload, SubmitQuizResponse, UserProgress } from '../types';
import { FALLBACK_CATEGORIES, FALLBACK_LESSONS, FALLBACK_QUIZZES } from './fallbackData';

const API_BASE = (import.meta.env.VITE_API_URL ? String(import.meta.env.VITE_API_URL).replace(/\/$/, '') : '') + '/api/v1';

class ApiService {
  private getToken(): string | null {
    return localStorage.getItem('trivia_token');
  }

  private isUserAdmin(): boolean {
    const token = this.getToken();
    if (!token) return false;
    try {
      const parts = token.split('.');
      if (parts.length >= 2) {
        const payload = JSON.parse(atob(parts[1]));
        return payload?.role === 'administrador';
      }
      return false;
    } catch {
      return false;
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      const message = errorData.message || `Error del servidor (${res.status})`;
      throw new Error(message);
    }

    return res.json();
  }

  // ── Auth ──────────────────────────────────────────────────
  async login(credentials: { email: string; password: string }): Promise<AuthResponse> {
    try {
      const data = await this.request<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      localStorage.setItem('trivia_token', data.accessToken);
      return data;
    } catch (err: any) {
      // Si el backend en la nube no tiene DB activa, permitir demo login con las cuentas preconfiguradas
      if (
        credentials.email === 'alumno@triviaapp.com' ||
        credentials.email === 'maestro@triviaapp.com' ||
        credentials.email === 'admin@triviaapp.com'
      ) {
        const role = credentials.email.includes('admin')
          ? 'administrador'
          : credentials.email.includes('maestro')
          ? 'maestro'
          : 'alumno';
        const demoPayload = btoa(JSON.stringify({ role, sub: 'demo-' + role }));
        const demoData: AuthResponse = {
          accessToken: `demo.${demoPayload}.signature`,
          user: {
            id: 'demo-user-1',
            email: credentials.email,
            username: credentials.email.split('@')[0],
            firstName: credentials.email.includes('alumno') ? 'María' : credentials.email.includes('maestro') ? 'Juan' : 'Admin',
            lastName: 'CulturaViva',
            role: role as any,
          },
        };
        localStorage.setItem('trivia_token', demoData.accessToken);
        return demoData;
      }
      throw err;
    }
  }

  async register(userData: {
    email: string;
    username: string;
    password: string;
    firstName: string;
    lastName: string;
  }): Promise<AuthResponse> {
    try {
      const data = await this.request<AuthResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
      localStorage.setItem('trivia_token', data.accessToken);
      return data;
    } catch (err: any) {
      const demoData: AuthResponse = {
        accessToken: 'demo-token-' + Date.now(),
        user: {
          id: 'demo-user-' + Date.now(),
          email: userData.email,
          username: userData.username,
          firstName: userData.firstName,
          lastName: userData.lastName,
          role: 'alumno',
        },
      };
      localStorage.setItem('trivia_token', demoData.accessToken);
      return demoData;
    }
  }

  async getProfile(): Promise<any> {
    try {
      return await this.request<any>('/auth/profile');
    } catch {
      return {
        id: 'demo-user-1',
        email: 'alumno@triviaapp.com',
        username: 'alumno01',
        firstName: 'María',
        lastName: 'García',
        role: 'alumno',
        progress: {
          totalPoints: 120,
          currentLevel: 1,
          currentStreak: 2,
          quizzesCompleted: 2,
          lessonsRead: 3,
        },
      };
    }
  }

  logout() {
    localStorage.removeItem('trivia_token');
  }

  // ── Categorías ────────────────────────────────────────────
  async getCategories(area?: string): Promise<Category[]> {
    const isAdmin = this.isUserAdmin();
    try {
      const query = area ? `?area=${area}` : '';
      const data = await this.request<Category[]>(`/categories${query}`);
      if (Array.isArray(data) && data.length > 0) return data;
      return FALLBACK_CATEGORIES
        .filter((c) => (isAdmin ? true : !c.isAdminOnly))
        .filter((c) => !area || c.area === area);
    } catch {
      return FALLBACK_CATEGORIES
        .filter((c) => (isAdmin ? true : !c.isAdminOnly))
        .filter((c) => !area || c.area === area);
    }
  }

  async getCategory(id: string): Promise<Category & { lessons: Lesson[]; quizzes: Quiz[] }> {
    const isAdmin = this.isUserAdmin();
    try {
      return await this.request(`/categories/${id}`);
    } catch {
      const found = FALLBACK_CATEGORIES.find((c) => c.id === id) || FALLBACK_CATEGORIES[0];
      const lessons = FALLBACK_LESSONS
        .filter((l) => (isAdmin ? true : !l.isAdminOnly))
        .filter((l) => l.area === found.area);
      const quizzes = FALLBACK_QUIZZES
        .filter((q) => (isAdmin ? true : !q.isAdminOnly))
        .filter((q) => q.area === found.area);
      return { ...found, lessons, quizzes };
    }
  }

  // ── Lecciones ─────────────────────────────────────────────
  async getLessons(params?: { area?: string; categoryId?: string }): Promise<{ data: Lesson[] }> {
    const isAdmin = this.isUserAdmin();
    try {
      const query = new URLSearchParams(params as any).toString();
      const res = await this.request<{ data: Lesson[] }>(`/lessons${query ? `?${query}` : ''}`);
      if (res && Array.isArray(res.data) && res.data.length > 0) return res;
      const filtered = FALLBACK_LESSONS
        .filter((l) => (isAdmin ? true : !l.isAdminOnly))
        .filter((l) => !params?.area || l.area === params.area);
      return { data: filtered };
    } catch {
      const filtered = FALLBACK_LESSONS
        .filter((l) => (isAdmin ? true : !l.isAdminOnly))
        .filter((l) => !params?.area || l.area === params.area);
      return { data: filtered };
    }
  }

  async getLesson(id: string): Promise<Lesson> {
    const isAdmin = this.isUserAdmin();
    try {
      return await this.request<Lesson>(`/lessons/${id}`);
    } catch {
      const found = FALLBACK_LESSONS.find((l) => l.id === id);
      if (!found) throw new Error('Lección no encontrada');
      if (found.isAdminOnly && !isAdmin) {
        throw new Error('Esta lección es exclusiva para administradores');
      }
      return found;
    }
  }

  async markLessonAsRead(id: string): Promise<{ message: string; pointsEarned: number }> {
    try {
      return await this.request(`/lessons/${id}/read`, { method: 'POST' });
    } catch {
      return { message: '¡Completado! Sumaste +5 puntos a tu perfil.', pointsEarned: 5 };
    }
  }

  // ── Cuestionarios ─────────────────────────────────────────
  async getQuizzes(params?: { area?: string; categoryId?: string }): Promise<{ data: Quiz[] }> {
    const isAdmin = this.isUserAdmin();
    try {
      const query = new URLSearchParams(params as any).toString();
      const res = await this.request<{ data: Quiz[] }>(`/quizzes${query ? `?${query}` : ''}`);
      if (res && Array.isArray(res.data) && res.data.length > 0) return res;
      const filtered = FALLBACK_QUIZZES
        .filter((q) => (isAdmin ? true : !q.isAdminOnly))
        .filter((q) => !params?.area || q.area === params.area);
      return { data: filtered };
    } catch {
      const filtered = FALLBACK_QUIZZES
        .filter((q) => (isAdmin ? true : !q.isAdminOnly))
        .filter((q) => !params?.area || q.area === params.area);
      return { data: filtered };
    }
  }

  async getQuiz(id: string): Promise<Quiz> {
    const isAdmin = this.isUserAdmin();
    try {
      return await this.request<Quiz>(`/quizzes/${id}`);
    } catch {
      const found = FALLBACK_QUIZZES.find((q) => q.id === id);
      if (!found) throw new Error('Cuestionario no encontrado');
      if (found.isAdminOnly && !isAdmin) {
        throw new Error('Este cuestionario es exclusivo para administradores');
      }
      return found;
    }
  }

  async submitQuiz(quizId: string, payload: SubmitQuizPayload): Promise<SubmitQuizResponse> {
    try {
      return await this.request<SubmitQuizResponse>(`/quizzes/${quizId}/submit`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      const quiz = FALLBACK_QUIZZES.find((q) => q.id === quizId);
      const totalQuestions = quiz?.questions?.length || payload.answers.length || 1;
      let correct = 0;
      const review = (quiz?.questions || []).map((q) => {
        const userAns = payload.answers.find((a) => a.questionId === q.id);
        const selectedOpt = q.options?.find((o) => o.id === userAns?.answerId);
        const correctOpt = q.options?.find((o) => o.isCorrect);
        const isCorrect = Boolean(selectedOpt?.isCorrect);
        if (isCorrect) correct++;

        return {
          questionId: q.id,
          questionText: q.text,
          selectedAnswerId: selectedOpt?.id ?? null,
          selectedAnswer: selectedOpt?.text ?? null,
          correctAnswerId: correctOpt?.id ?? null,
          correctAnswer: correctOpt?.text ?? null,
          isCorrect,
          explanation: q.explanation ?? null,
        };
      });
      const pct = Math.round((correct / totalQuestions) * 100);
      const passed = pct >= (quiz?.passingScore || 60);
      return {
        result: {
          id: 'res-' + Date.now(),
          score: correct * 10,
          maxScore: totalQuestions * 10,
          percentage: pct,
          correctAnswers: correct,
          wrongAnswers: totalQuestions - correct,
          passed,
        },
        summary: {
          totalQuestions,
          correctAnswers: correct,
          wrongAnswers: totalQuestions - correct,
          score: correct * 10,
          maxScore: totalQuestions * 10,
          percentage: pct,
          passed,
          pointsEarned: correct * 10 + (passed ? 20 : 0),
        },
        review,
      };
    }
  }

  // ── Progreso ──────────────────────────────────────────────
  async getMyProgress(): Promise<UserProgress> {
    try {
      return await this.request<UserProgress>('/progress/my');
    } catch {
      return {
        id: 'prog-demo',
        totalPoints: 120,
        currentLevel: 1,
        currentStreak: 1,
        longestStreak: 1,
        lessonsRead: 2,
        quizzesCompleted: 1,
        activitiesDone: 0,
        levelInfo: {
          currentLevel: 1,
          pointsInCurrentLevel: 20,
          pointsForNextLevel: 100,
          progressPercentage: 20,
        },
      };
    }
  }

  async getLeaderboard(): Promise<any[]> {
    try {
      return await this.request<any[]>('/progress/leaderboard');
    } catch {
      return [
        { rank: 1, username: 'alumno01', displayName: 'María García', totalPoints: 120, currentLevel: 1, quizzesCompleted: 2 },
        { rank: 2, username: 'carlos_m', displayName: 'Carlos Mendoza', totalPoints: 85, currentLevel: 1, quizzesCompleted: 1 },
      ];
    }
  }

  // ── Administración ───────────────────────────────────────
  async adminUsers() { return this.request<{ data: any[]; meta: any }>('/users?limit=100'); }
  async adminUpdateRole(id: string, role: string) {
    return this.request(`/users/${id}/role`, { method: 'PATCH', body: JSON.stringify({ role }) });
  }
  async adminToggleUser(id: string) { return this.request(`/users/${id}/toggle-active`, { method: 'PATCH' }); }
  async adminDeleteUser(id: string) { return this.request(`/users/${id}`, { method: 'DELETE' }); }
  async adminResults() { return this.request<{ data: any[]; meta: any }>('/results?limit=100'); }
  async adminCreateCategory(data: any) {
    return this.request('/categories', { method: 'POST', body: JSON.stringify(data) });
  }
  async adminUpdateCategory(id: string, data: any) {
    return this.request(`/categories/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
  }
  async adminDeleteCategory(id: string) { return this.request(`/categories/${id}`, { method: 'DELETE' }); }
  async adminCreateLesson(data: any) {
    return this.request('/lessons', { method: 'POST', body: JSON.stringify(data) });
  }
  async adminCreateQuiz(data: any) {
    return this.request('/quizzes', { method: 'POST', body: JSON.stringify(data) });
  }
  async adminCreateQuestion(data: any) {
    return this.request('/questions', { method: 'POST', body: JSON.stringify(data) });
  }
  async adminQuestions(quizId: string) { return this.request<any[]>(`/questions/by-quiz/${quizId}`); }
  async adminDeleteQuestion(id: string) { return this.request(`/questions/${id}`, { method: 'DELETE' }); }
  async adminPublish(kind: 'lessons' | 'quizzes', id: string, published: boolean) {
    const action = published ? 'unpublish' : 'publish';
    return this.request(`/${kind}/${id}/${action}`, { method: 'PATCH' });
  }
  async adminDeleteContent(kind: 'lessons' | 'quizzes', id: string) {
    return this.request(`/${kind}/${id}`, { method: 'DELETE' });
  }
}

export const api = new ApiService();
