import { AuthResponse, Category, Lesson, Quiz, SubmitQuizPayload, SubmitQuizResponse, UserProgress } from '../types';

const API_BASE = (import.meta.env.VITE_API_URL ? String(import.meta.env.VITE_API_URL).replace(/\/$/, '') : '') + '/api/v1';

class ApiService {
  private getToken(): string | null {
    return localStorage.getItem('trivia_token');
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
    const data = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    localStorage.setItem('trivia_token', data.accessToken);
    return data;
  }

  async register(userData: {
    email: string;
    username: string;
    password: string;
    firstName: string;
    lastName: string;
  }): Promise<AuthResponse> {
    const data = await this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    localStorage.setItem('trivia_token', data.accessToken);
    return data;
  }

  async getProfile() {
    return this.request<{ user: any }>('/auth/profile');
  }

  logout() {
    localStorage.removeItem('trivia_token');
  }

  // ── Categorías ────────────────────────────────────────────
  async getCategories(area?: string): Promise<Category[]> {
    const query = area ? `?area=${area}` : '';
    return this.request<Category[]>(`/categories${query}`);
  }

  async getCategory(id: string): Promise<Category & { lessons: Lesson[]; quizzes: Quiz[] }> {
    return this.request(`/categories/${id}`);
  }

  // ── Lecciones ─────────────────────────────────────────────
  async getLessons(params?: { area?: string; categoryId?: string }): Promise<{ data: Lesson[] }> {
    const query = new URLSearchParams(params as any).toString();
    return this.request<{ data: Lesson[] }>(`/lessons${query ? `?${query}` : ''}`);
  }

  async getLesson(id: string): Promise<Lesson> {
    return this.request<Lesson>(`/lessons/${id}`);
  }

  async markLessonAsRead(id: string): Promise<{ message: string; pointsEarned: number }> {
    return this.request(`/lessons/${id}/read`, { method: 'POST' });
  }

  // ── Cuestionarios ─────────────────────────────────────────
  async getQuizzes(params?: { area?: string; categoryId?: string }): Promise<{ data: Quiz[] }> {
    const query = new URLSearchParams(params as any).toString();
    return this.request<{ data: Quiz[] }>(`/quizzes${query ? `?${query}` : ''}`);
  }

  async getQuiz(id: string): Promise<Quiz> {
    return this.request<Quiz>(`/quizzes/${id}`);
  }

  async submitQuiz(quizId: string, payload: SubmitQuizPayload): Promise<SubmitQuizResponse> {
    return this.request<SubmitQuizResponse>(`/quizzes/${quizId}/submit`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // ── Progreso ──────────────────────────────────────────────
  async getMyProgress(): Promise<UserProgress> {
    return this.request<UserProgress>('/progress/my');
  }

  async getLeaderboard(): Promise<any[]> {
    return this.request<any[]>('/progress/leaderboard');
  }
}

export const api = new ApiService();

