import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDeleteDialogueComponent } from './post-delete-dialogue.component';

describe('PostDeleteDialogueComponent', () => {
  let component: PostDeleteDialogueComponent;
  let fixture: ComponentFixture<PostDeleteDialogueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostDeleteDialogueComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDeleteDialogueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
