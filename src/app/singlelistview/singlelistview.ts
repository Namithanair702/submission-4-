import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../apiservice/apiservice';

@Component({
  selector: 'app-singlelistview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './singlelistview.html',
  styleUrl: './singlelistview.css',
})
export class SingleListview {
  singleproduct: any;

  constructor(
    private route: ActivatedRoute,
    private apiservice: Apiservice,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const productid = this.route.snapshot.paramMap.get('titleid');

    if (productid) {
      this.apiservice.getsingleProducts(productid).subscribe((data: any) => {
        this.singleproduct = data;
        this.cdr.detectChanges();
      });
    }
  }
}
