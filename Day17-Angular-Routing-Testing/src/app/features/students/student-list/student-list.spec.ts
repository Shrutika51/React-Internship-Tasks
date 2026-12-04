import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StudentListComponent } from './student-list';

describe('StudentListComponent', () => {
  let component: StudentListComponent;
  let fixture: ComponentFixture<StudentListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentListComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the student list component', () => {
    expect(component).toBeTruthy();
  });

  it('should display all four students', () => {
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const studentCards = compiled.querySelectorAll('.student-card');

    expect(studentCards.length).toBe(4);
  });
});