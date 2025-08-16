import { Component } from '@angular/core';
import { Course } from './course.model';
import { CourseListComponent } from './course-list/course-list';
import { CourseDetailComponent } from './course-detail/course-detail';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CourseListComponent, CourseDetailComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'EduLearn Courses';

  courses: Course[] = [
    { id: 1, title: 'Angular Basics', description: 'Components, templates, and data binding.', author: 'Jane Doe' },
    { id: 2, title: 'TypeScript Essentials', description: 'Types, interfaces, and classes.', author: 'John Smith' },
    { id: 3, title: 'RxJS Quickstart', description: 'Streams, observables, and operators.', author: 'Ava Patel' }
  ];

  selectedCourse: Course | null = null;

  onSelect(course: Course) {
    this.selectedCourse = course;
  }
}