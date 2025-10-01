import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './post-form.component.html'
})
export class PostFormComponent {
  @Input() editingPost: any;
  @Output() saved = new EventEmitter();
  title = '';

  constructor(private postService: PostService) {}

  ngOnChanges() {
    if (this.editingPost) this.title = this.editingPost.title;
  }

  async submit() {
    if (!this.title.trim()) return;
    if (this.editingPost) await this.postService.updatePost(this.editingPost.id, this.title);
    else await this.postService.addPost(this.title);
    this.title = '';
    this.saved.emit();
  }
}
