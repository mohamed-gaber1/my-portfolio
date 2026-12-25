import { Component, input } from '@angular/core';

const STROKE: Record<string, string> = {
  mail: 'M3 6h18v12H3z M3 7l9 7 9-7',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.800 12 21 12 21z M12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  download: 'M12 4v11 M7 11l5 5 5-5 M5 20h14',
  external: 'M14 5h5v5 M19 5l-8 8 M18 14v5H5V6h5',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  cap: 'M2 9l10-5 10 5-10 5z M6 11.500V16c3.500 3 8.500 3 12 0v-4.500 M22 9v6',
  server: 'M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01',
  database: 'M4 6c0-4 16-4 16 0s-16 4-16 0z M4 6v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0',
  layout: 'M3 4h18v16H3z M3 9h18 M9 9v11',
  tool: 'M4 17l6-6-6-6 M12 19h8',
};

const FILL: Record<string, string> = {
  github:
    'M12 .5C5.650.5.5 5.650.5 12c0 5.080 3.290 9.390 7.860 10.910.580.110.790-.250.790-.560v-2c-3.200.700-3.870-1.360-3.870-1.360-.520-1.330-1.280-1.690-1.280-1.690-1.050-.720.080-.700.080-.700 1.160.080 1.770 1.190 1.770 1.190 1.030 1.760 2.700 1.260 3.360.960.100-.750.400-1.260.730-1.550-2.550-.290-5.240-1.280-5.240-5.690 0-1.260.450-2.290 1.180-3.090-.120-.290-.510-1.460.110-3.050 0 0 .970-.310 3.170 1.180a11 11 0 0 1 5.780 0c2.200-1.490 3.170-1.180 3.170-1.180.620 1.590.230 2.760.110 3.050.740.800 1.180 1.830 1.180 3.090 0 4.420-2.690 5.390-5.250 5.680.410.360.780 1.060.780 2.140v3.170c0 .310.210.670.800.560A11.500 11.500 0 0 0 23.500 12C23.500 5.650 18.350.5 12 .5z',
  linkedin:
    'M20.450 20.450h-3.550v-5.570c0-1.330-.030-3.040-1.850-3.040-1.850 0-2.140 1.450-2.140 2.940v5.670H9.350V9h3.420v1.560h.050c.480-.900 1.640-1.850 3.370-1.850 3.600 0 4.270 2.370 4.270 5.460v6.280zM5.340 7.430a2.060 2.060 0 1 1 0-4.130 2.060 2.060 0 0 1 0 4.130zM7.120 20.450H3.560V9h3.560v11.450z',
};

@Component({
  selector: 'app-icon',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      @if (fill[name()]; as d) {
        <path [attr.d]="d" fill="currentColor" />
      } @else {
        <path [attr.d]="stroke[name()]" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
      }
    </svg>
  `,
  styles: ':host{display:inline-flex;width:1.15em;height:1.15em;flex:none} svg{width:100%;height:100%}',
})
export class Icon {
  readonly name = input.required<string>();
  protected readonly fill = FILL;
  protected readonly stroke = STROKE;
}
