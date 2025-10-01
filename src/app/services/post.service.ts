import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({ providedIn: 'root' })
export class PostService {
  constructor(private supabase: SupabaseService) {}

  async fetchPosts() {
    const { data, error } = await this.supabase.client
      .from('posts')
      .select('id, title, user_id, user_email, created_at')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  }

  async addPost(title: string) {
    const user = (await this.supabase.client.auth.getUser()).data.user;
    if (!user) throw new Error('Not authenticated');
    const { data, error } = await this.supabase.client
      .from('posts')
      .insert({ title, user_id: user.id, user_email: user.email ?? null })
      .select();
    if (error) throw error;
    return data;
  }

  async updatePost(id: number, title: string) {
    const { data, error } = await this.supabase.client
      .from('posts')
      .update({ title })
      .eq('id', id)
      .select();
    if (error) throw error;
    return data;
  }

  async deletePost(id: number) {
    const { data, error } = await this.supabase.client
      .from('posts')
      .delete()
      .eq('id', id);
    if (error) throw error;
    return data;
  }
}
