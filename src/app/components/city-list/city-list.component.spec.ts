import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { AppModule } from '../../app.module';
import { CityListComponent } from './city-list.component';

describe('CityListComponent', () => {
  it('should show the cities and mark those with over a million people', async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()]
    }).compileComponents();

    const fixture = TestBed.createComponent(CityListComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('http://localhost:8080/cities').flush([
      { name: 'Big', area: 500, population: 1_200_000, density: 2400 },
      { name: 'Small', area: 50, population: 30_000, density: 600 }
    ]);
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tr.mat-mdc-row');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('1,200,000');
    expect(rows[0].classList).toContain('population-over-million');
    expect(rows[1].classList).not.toContain('population-over-million');
  });
});
