import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.css']
})
export class CourseListComponent {
  @Input() courses: Course[] = [];
  @Output() select = new EventEmitter<Course>();

  selectCourse(course: Course) {
    this.select.emit(course);
  }
}