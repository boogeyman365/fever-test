import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { AgGridModule } from 'ag-grid-angular';
import {
  ColDef,
  ColumnState,
  GridApi,
  RowClickedEvent,
  SortChangedEvent
} from 'ag-grid-community';
import { PetService } from '../../core/services/pet.service';
import { Pet } from '../../core/models/pet.model';
import { getPetOfTheDay } from '../../core/utils/pet-utils';
import { takeUntil } from 'rxjs';
import { UnsubscribeDestroy } from '../../core/utils/unsubscribe-destroy';
import { BehaviorSubject } from 'rxjs';
import { columnDefs, gridOptions } from '../../core/utils/home-grid.config';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule, AgGridModule],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
})
export class HomePageComponent extends UnsubscribeDestroy implements OnInit {

  columnDefs = columnDefs;
  gridOptions = gridOptions;

  private gridApi!: GridApi<Pet>;
  private _currentPage$ = new BehaviorSubject<number>(1);

  rowData: Pet[] = [];
  petOfTheDay: Pet | null = null;

  currentPage$ = this._currentPage$.asObservable();
  totalPages$ = new BehaviorSubject<number>(1);

  constructor(
    private petService: PetService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    super();
  }

  ngOnInit() {
    this.initializePageFromQueryParams();
    this.recoverSortFromQueryParams();
    this.loadPets();
  }

  loadPets() {
    this.petService.getPets().pipe(takeUntil(this.destroy$))
    .subscribe(({ pets, totalPages }) => {
      this.rowData = pets;
      this.totalPages$.next(totalPages);
    });
  }

  /**
   * Initialize page from query param
   */
  initializePageFromQueryParams() {
    const pageParam = Number(this.route.snapshot.queryParamMap.get('page'));
    const page = !isNaN(pageParam) && pageParam > 0 ? pageParam : 1;
    this._currentPage$.next(page);
  }

  /**
   * Recover sort from query params
   */
  recoverSortFromQueryParams() {
    const sortParam = this.route.snapshot.queryParamMap.get('sort');
    const sortModel: ColumnState[] = sortParam ? JSON.parse(sortParam) : [];

    this.gridOptions.onGridReady = (params) => {
      this.gridApi = params.api;
      if (sortModel.length) {
        this.gridApi.applyColumnState({ state: sortModel, defaultState: { sort: null } });
      }
    };

    this.gridOptions.onFirstDataRendered = () => {
      this.currentPage$.subscribe(page => {
        if (this.gridApi) {
          this.gridApi.paginationGoToPage(page - 1);
        }
      });
    };
  }

  /**
   * On sort changed event
   * @param {SortChangedEvent} event SortChangedEvent
   */
  onSortChanged(event: SortChangedEvent) {
    const columnStates = event.api.getColumnState();
    const sortedColumns = columnStates.filter(({ sort }) => !!sort);

    const sortState = sortedColumns.map(({ colId, sort, sortIndex }) => ({
      colId,
      sort,
      sortIndex
    }));

    const sortParam = sortState.length > 0 ? JSON.stringify(sortState) : null;

    this.router.navigate([], {
      queryParams: { sort: sortParam },
      queryParamsHandling: 'merge'
    });
  }

  onRowClicked(event: RowClickedEvent) {
    this.router.navigate(['/pets', event.data.id]);
  }

  /**
   * Go to pet of the day
   */
  async goToPetOfTheDay() {
    this.petOfTheDay = await getPetOfTheDay(this.rowData);
    if (this.petOfTheDay) {
      this.router.navigate(['/pets', this.petOfTheDay.id]);
    }
  }

  /**
   * Go to page with offset function
   * @param {number} offset
   */
  goToPage(offset: number) {
    if (!this.gridApi) return;

    const pageParam = Number(this.route.snapshot.queryParamMap.get('page')) ?? 1;
    const totalPages = this.gridApi.paginationGetTotalPages();
    let targetPage = pageParam + offset;

    // Limit between 1 and totalPages
    if (targetPage < 1) targetPage = 1;
    if (targetPage > totalPages) targetPage = totalPages;

    this.gridApi.paginationGoToPage(targetPage - 1);

    this._currentPage$.next(targetPage);
    this.updateUrlPage(targetPage);
  }

  goToNextPage() {
    this.goToPage(1);
  }

  goToPreviousPage() {
    this.goToPage(-1);
  }

  updateUrlPage(page: number) {
    this.router.navigate([], { queryParams: { page }, queryParamsHandling: 'merge' });
  }
}
