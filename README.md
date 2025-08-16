# EduLearn Courses — Angular Assignment

## How to Install and Run
1. Install Node.js and Angular CLI:
   ```bash
   npm install -g @angular/cli

2. Open this project in your terminal.


3. Install dependencies:

npm install


4. Run the app:

ng serve -o


5. The browser will open automatically at http://localhost:4200 showing:

Left panel: Course list in a table

Right panel: "Select a course..." message initially

Clicking View Details shows editable course details

Editing the title updates the table instantly




Binding Types Used

Property Binding
Pass selected course from AppComponent to CourseDetailComponent:

<app-course-detail [course]="selectedCourse"></app-course-detail>

Event Binding
Capture click in CourseListComponent and send to AppComponent:

<app-course-list (select)="onSelect($event)"></app-course-list>

this.select.emit(course);

Two-Way Binding
Edit course details in CourseDetailComponent with live updates:

<input [(ngModel)]="course.title" name="title" />


Project Structure and File Details

src/
  main.ts                 # Bootstraps AppComponent using bootstrapApplication
  app/
    app.ts                # Root component: holds courses list, selectedCourse, onSelect()
    app.html              # Layout: two columns with course list and detail
    app.css               # Styles for layout, table, buttons, etc.
    app.config.ts         # Angular CLI app configuration (generated)
    course.model.ts       # Interface for Course (id, title, description, author)
    course-list/
      course-list.ts      # Standalone component: lists courses, emits select event
      course-list.html    # Table template for courses with "View Details" button
      course-list.css     # Styles for course list table
      course-list.spec.ts # CLI-generated test file (not required for assignment)
    course-detail/
      course-detail.ts    # Standalone component: displays and edits selected course
      course-detail.html  # Template with form inputs using two-way binding
      course-detail.css   # Styles for course detail form
      course-detail.spec.ts # CLI-generated test file (not required for assignment)

#Running Browser Output

When running ng serve -o, the browser displays:

#EduLearn Courses heading

1.Left: Table with all courses (Title, Author, View Details button)

2.Right: Empty panel until a course is selected

3.Clicking View Details fills the right panel with editable fields

4.Edits to the title, author, or description appear instantly in the left table