import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { AuthComponent } from './components/auth/auth.component';
import { PostFormComponent } from './components/post-list/post-form.component';
import { PostListComponent } from './components/post-list/post-list.component';
import { AuthService } from './services/auth.service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, AuthComponent, PostFormComponent, PostListComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  user: any;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.getUser().then(res => this.user = res.data.user);
    this.authService.onAuthStateChange((user: any) => this.user = user);
  }

  logout() {
    this.authService.signOut();
  }

  editingPost: any;

  onSaved() {
    this.editingPost = null;
  }
}
