import { ColDef, ICellRendererParams, GridOptions, RowClassParams } from "ag-grid-community";
import { Pet, HealthStatus } from "../models/pet.model";
import { calculateHealth } from "./pet-utils";

export const columnDefs: ColDef[] = [
  {
    headerName: '',
    field: 'photo_url',
    width: 80,
    pinned: window.innerWidth < 700 ? 'left' : null,
    cellRenderer: (params: ICellRendererParams) => {
      const defaultImg = '/images/not-found.jpg';
      const src = params.value || defaultImg;
      return `<img src="${src}" alt="Pet thumbnail"
                   style="width:60px; height:60px; object-fit:cover; border-radius:50%;"
                   onerror="this.onerror=null; this.src='${defaultImg}';"/>`;
    },
    cellStyle: { padding: '2px', overflow: 'visible', display: 'flex', justifyContent: 'center', alignItems: 'center' }
  },
  {
    field: 'name',
    flex: 2,
    width: window.innerWidth < 700 ? 120 : undefined,
    pinned: window.innerWidth < 700 ? 'left' : null,
    cellStyle: { display: 'flex', alignItems: 'center', fontWeight: '500', fontSize: '1.5em' }
  },
  { field: 'kind', flex: 1, minWidth: 90 },
  { field: 'weight', flex: 1, minWidth: 90, valueFormatter: params => `${params.value} g` },
  { field: 'height', flex: 1, minWidth: 90, valueFormatter: params => `${params.value} cm` },
  { field: 'length', flex: 1, minWidth: 90, valueFormatter: params => `${params.value} cm` },
  {
    field: 'health',
    headerName: 'Health',
    sortable: false,
    minWidth: 90,
    maxWidth: 150,
    valueGetter: (params) => calculateHealth(params.data as Pet),
    cellStyle: (params) => {
      const baseStyle = { display: 'flex', alignItems: 'center' };
      let colorStyle = {};
      switch (params.value) {
        case HealthStatus.HEALTHY:
          colorStyle = { color: 'var(--color-info)', fontWeight: 'bold' };
          break;
        case HealthStatus.VERY_HEALTHY:
          colorStyle = { color: 'var(--color-success)', fontWeight: 'bold' };
          break;
        case HealthStatus.UNHEALTHY:
          colorStyle = { color: 'var(--color-danger)', fontWeight: 'bold' };
          break;
      }
      return { ...baseStyle, ...colorStyle };
    }
  }
];

export const gridOptions: GridOptions = {
  defaultColDef: {
    resizable: false,
    sortable: true,
    filter: false,
    autoHeight: true,
    cellStyle: { display: 'flex', alignItems: 'center' }
  },
  pagination: true,
  paginationPageSize: 15,
  suppressPaginationPanel: true,
  suppressHorizontalScroll: false,
  multiSortKey: 'ctrl',
  getRowStyle: (params: RowClassParams) => params?.data ? { cursor: 'pointer' } : undefined
};