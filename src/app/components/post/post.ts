import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Post } from '../../services/post';

@Component({
  selector: 'app-post',
  standalone: true,  
  imports: [CommonModule, FormsModule], 
  templateUrl: './post.html',
  styleUrls: ['./post.css']
})
export class PostComponent {
  response: any;
  postData = { title: '', body: '', userId: 1 };

  constructor(private post: Post) { }

  enviarPost() {
    this.post.createPost(this.postData).subscribe(res => {
      this.response = res;
      this.postData = { title: '', body: '', userId: 1 };
    });
  }
}


