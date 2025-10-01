import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [NgFor, NgIf, DatePipe],
  templateUrl: './post-list.component.html'
})
export class PostListComponent {
  @Input() user: any;
  @Output() edit = new EventEmitter();
  posts: any[] = [];

  constructor(private postService: PostService) {}

  async ngOnInit() {
    this.loadPosts();
  }

  async loadPosts() {
    this.posts = await this.postService.fetchPosts();
  }

  async deletePost(id: number) {
    await this.postService.deletePost(id);
    this.loadPosts();
  }
}
